import fs from 'fs';
import path from 'path';
import dbConnect from './dbConnect';
import User from './models/User';
import Stadium from './models/Stadium';
import Review from './models/Review';
import { sampleStadiums, sampleReviews, sampleUsers } from './sampleData';

const DB_FILE_PATH = path.join(process.cwd(), 'src', 'lib', 'db.json');

// Ensure local JSON DB file exists with sample data
function initJsonDb() {
  if (!fs.existsSync(DB_FILE_PATH)) {
    const parentDir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    const initialData = {
      stadiums: sampleStadiums,
      reviews: sampleReviews,
      users: sampleUsers
    };
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

// Read JSON DB
function readJsonDb() {
  initJsonDb();
  try {
    const data = fs.readFileSync(DB_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading JSON database:", error);
    return { stadiums: [], reviews: [], users: [] };
  }
}

// Write JSON DB
function writeJsonDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error("Error writing JSON database:", error);
  }
}

export async function isMongoConnected(): Promise<boolean> {
  try {
    const conn = await dbConnect();
    return conn !== null;
  } catch (e) {
    return false;
  }
}

// ================= STADIUM OPERATIONS =================

export async function getStadiums(searchQuery?: string): Promise<any[]> {
  if (await isMongoConnected()) {
    let filter: any = {};
    if (searchQuery) {
      const regex = new RegExp(searchQuery, 'i');
      filter = {
        $or: [
          { name: regex },
          { homeClubs: regex },
          { 'location.city': regex },
          { 'location.country': regex }
        ]
      };
    }
    return await Stadium.find(filter).lean();
  } else {
    const db = readJsonDb();
    let stadiums = db.stadiums;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      stadiums = stadiums.filter((s: any) => 
        s.name.toLowerCase().includes(query) ||
        s.homeClubs.some((c: string) => c.toLowerCase().includes(query)) ||
        s.location.city.toLowerCase().includes(query) ||
        s.location.country.toLowerCase().includes(query)
      );
    }
    return stadiums;
  }
}

export async function getStadiumBySlug(slug: string): Promise<any | null> {
  if (await isMongoConnected()) {
    return await Stadium.findOne({ slug }).lean();
  } else {
    const db = readJsonDb();
    return db.stadiums.find((s: any) => s.slug === slug || s.id === slug) || null;
  }
}

export async function saveStadium(stadiumData: any): Promise<any> {
  if (await isMongoConnected()) {
    if (stadiumData.id || stadiumData._id) {
      const id = stadiumData.id || stadiumData._id;
      return await Stadium.findByIdAndUpdate(id, stadiumData, { new: true });
    } else {
      const newStadium = new Stadium(stadiumData);
      return await newStadium.save();
    }
  } else {
    const db = readJsonDb();
    if (stadiumData.id) {
      const index = db.stadiums.findIndex((s: any) => s.id === stadiumData.id);
      if (index !== -1) {
        db.stadiums[index] = { ...db.stadiums[index], ...stadiumData };
      }
    } else {
      stadiumData.id = stadiumData.slug || `stadium-${Date.now()}`;
      db.stadiums.push(stadiumData);
    }
    writeJsonDb(db);
    return stadiumData;
  }
}

export async function deleteStadium(id: string): Promise<boolean> {
  if (await isMongoConnected()) {
    const res = await Stadium.deleteOne({ $or: [{ _id: id }, { slug: id }, { id }] });
    return res.deletedCount > 0;
  } else {
    const db = readJsonDb();
    const len = db.stadiums.length;
    db.stadiums = db.stadiums.filter((s: any) => s.id !== id && s.slug !== id);
    writeJsonDb(db);
    return db.stadiums.length < len;
  }
}

// ================= REVIEW OPERATIONS =================

export async function getReviews(stadiumId: string): Promise<any[]> {
  if (await isMongoConnected()) {
    return await Review.find({ stadiumId }).sort({ createdAt: -1 }).lean();
  } else {
    const db = readJsonDb();
    return db.reviews
      .filter((r: any) => r.stadiumId === stadiumId)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export async function getAllReviews(): Promise<any[]> {
  if (await isMongoConnected()) {
    return await Review.find({}).sort({ createdAt: -1 }).lean();
  } else {
    const db = readJsonDb();
    return db.reviews.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export async function saveReview(reviewData: any): Promise<any> {
  if (await isMongoConnected()) {
    const newReview = new Review(reviewData);
    const saved = await newReview.save();
    // Update aggregate score for the stadium
    await updateStadiumOverallScore(reviewData.stadiumId);
    return saved;
  } else {
    const db = readJsonDb();
    reviewData.id = `rev-${Date.now()}`;
    reviewData.likes = [];
    reviewData.comments = [];
    reviewData.createdAt = new Date().toISOString();
    db.reviews.push(reviewData);
    writeJsonDb(db);
    
    // Update local stadium overall score
    await updateStadiumOverallScore(reviewData.stadiumId);
    return reviewData;
  }
}

export async function likeReview(reviewId: string, userId: string): Promise<any> {
  if (await isMongoConnected()) {
    const review = await Review.findById(reviewId);
    if (!review) return null;
    const index = review.likes.indexOf(userId);
    if (index === -1) {
      review.likes.push(userId);
    } else {
      review.likes.splice(index, 1);
    }
    return await review.save();
  } else {
    const db = readJsonDb();
    const index = db.reviews.findIndex((r: any) => r.id === reviewId);
    if (index !== -1) {
      const review = db.reviews[index];
      const uIndex = review.likes.indexOf(userId);
      if (uIndex === -1) {
        review.likes.push(userId);
      } else {
        review.likes.splice(uIndex, 1);
      }
      writeJsonDb(db);
      return review;
    }
    return null;
  }
}

export async function addCommentToReview(reviewId: string, commentData: { userId: string, userName: string, content: string }): Promise<any> {
  const newComment = {
    ...commentData,
    id: `com-${Date.now()}`,
    createdAt: new Date().toISOString()
  };

  if (await isMongoConnected()) {
    const review = await Review.findById(reviewId);
    if (!review) return null;
    review.comments.push(newComment);
    return await review.save();
  } else {
    const db = readJsonDb();
    const index = db.reviews.findIndex((r: any) => r.id === reviewId);
    if (index !== -1) {
      db.reviews[index].comments.push(newComment);
      writeJsonDb(db);
      return db.reviews[index];
    }
    return null;
  }
}

export async function deleteReview(reviewId: string): Promise<boolean> {
  if (await isMongoConnected()) {
    const review = await Review.findById(reviewId);
    const stadiumId = review?.stadiumId;
    const res = await Review.deleteOne({ _id: reviewId });
    if (stadiumId) {
      await updateStadiumOverallScore(stadiumId);
    }
    return res.deletedCount > 0;
  } else {
    const db = readJsonDb();
    const len = db.reviews.length;
    const review = db.reviews.find((r: any) => r.id === reviewId);
    const stadiumId = review?.stadiumId;
    db.reviews = db.reviews.filter((r: any) => r.id !== reviewId);
    writeJsonDb(db);
    if (stadiumId) {
      await updateStadiumOverallScore(stadiumId);
    }
    return db.reviews.length < len;
  }
}

// Helper to recalculate aggregate score
async function updateStadiumOverallScore(stadiumId: string) {
  const reviews = await getReviews(stadiumId);
  if (reviews.length === 0) return;

  const sum = reviews.reduce((acc, r) => acc + r.ratings.overall, 0);
  const avg = Number((sum / reviews.length).toFixed(1));

  if (await isMongoConnected()) {
    await Stadium.findOneAndUpdate({ $or: [{ _id: stadiumId }, { slug: stadiumId }, { id: stadiumId }] }, { overallScore: avg });
  } else {
    const db = readJsonDb();
    const index = db.stadiums.findIndex((s: any) => s.id === stadiumId || s.slug === stadiumId);
    if (index !== -1) {
      db.stadiums[index].overallScore = avg;
      writeJsonDb(db);
    }
  }
}

// ================= USER OPERATIONS =================

export async function getUserByEmail(email: string): Promise<any | null> {
  if (await isMongoConnected()) {
    return await User.findOne({ email }).lean();
  } else {
    const db = readJsonDb();
    return db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }
}

export async function getUserById(id: string): Promise<any | null> {
  if (await isMongoConnected()) {
    return await User.findById(id).lean();
  } else {
    const db = readJsonDb();
    return db.users.find((u: any) => u.id === id) || null;
  }
}

export async function createUser(userData: any): Promise<any> {
  if (await isMongoConnected()) {
    const newUser = new User(userData);
    return await newUser.save();
  } else {
    const db = readJsonDb();
    userData.id = `usr-${Date.now()}`;
    userData.favorites = [];
    userData.wishlist = [];
    userData.createdAt = new Date().toISOString();
    db.users.push(userData);
    writeJsonDb(db);
    return userData;
  }
}

export async function updateUser(userId: string, updateData: any): Promise<any> {
  if (await isMongoConnected()) {
    return await User.findByIdAndUpdate(userId, updateData, { new: true });
  } else {
    const db = readJsonDb();
    const index = db.users.findIndex((u: any) => u.id === userId);
    if (index !== -1) {
      db.users[index] = { ...db.users[index], ...updateData };
      writeJsonDb(db);
      return db.users[index];
    }
    return null;
  }
}
