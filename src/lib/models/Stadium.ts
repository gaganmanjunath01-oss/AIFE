import mongoose, { Schema } from 'mongoose';

const StadiumSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  location: {
    city: { type: String, required: true },
    country: { type: String, required: true },
    address: { type: String, required: true }
  },
  capacity: { type: Number, required: true },
  homeClubs: [{ type: String }],
  yearOpened: { type: Number, required: true },
  images: [{ type: String }],
  mapCoordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  ticketInfo: {
    generalAdmission: { priceLocal: Number, currency: String, priceUSD: Number },
    lowerTier: { priceLocal: Number, currency: String, priceUSD: Number },
    upperTier: { priceLocal: Number, currency: String, priceUSD: Number },
    premium: { priceLocal: Number, currency: String, priceUSD: Number },
    hospitality: { priceLocal: Number, currency: String, priceUSD: Number },
    vip: { priceLocal: Number, currency: String, priceUSD: Number },
    officialLink: String,
    priceVariationNotes: String,
    availabilityStatus: { type: String, enum: ['Available', 'Limited', 'Sold Out'], default: 'Available' }
  },
  seatQuality: {
    atmosphereRating: Number,
    viewRating: Number,
    comfortRating: Number,
    weatherProtectionRating: Number,
    accessibilityRating: Number,
    overallRating: Number,
    recommendations: {
      bestAtmosphere: String,
      bestValue: String,
      bestView: String,
      familyFriendly: String
    }
  },
  foodBeverage: {
    averageSpending: Number,
    dietaryOptions: {
      vegetarian: { type: Boolean, default: false },
      vegan: { type: Boolean, default: false },
      halal: { type: Boolean, default: false },
      glutenFree: { type: Boolean, default: false }
    },
    popularItems: [{
      name: String,
      price: Number,
      tasteRating: Number,
      popularity: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' }
    }]
  },
  vipExperience: {
    priceRange: String,
    description: String,
    benefits: [{ type: String }],
    verdict: String,
    rating: Number
  },
  overallScore: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.models.Stadium || mongoose.model('Stadium', StadiumSchema);
