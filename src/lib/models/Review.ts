import mongoose, { Schema } from 'mongoose';

const CommentSchema = new Schema({
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ReviewSchema = new Schema({
  stadiumId: { type: String, required: true, index: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  ratings: {
    atmosphere: { type: Number, required: true },
    seatQuality: { type: Number, required: true },
    foodQuality: { type: Number, required: true },
    foodValue: { type: Number, required: true },
    cleanliness: { type: Number, required: true },
    security: { type: Number, required: true },
    accessibility: { type: Number, required: true },
    vipExperience: { type: Number, required: true },
    overall: { type: Number, required: true }
  },
  likes: [{ type: String }], // User IDs
  comments: [CommentSchema]
}, { timestamps: true });

export default mongoose.models.Review || mongoose.model('Review', ReviewSchema);
