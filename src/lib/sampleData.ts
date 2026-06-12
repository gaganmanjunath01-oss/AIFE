export const sampleStadiums = [
  {
    id: "santiago-bernabeu",
    name: "Estadio Santiago Bernabéu",
    slug: "santiago-bernabeu",
    location: {
      city: "Madrid",
      country: "Spain",
      address: "Paseo de la Castellana, 142, 28036"
    },
    capacity: 83186,
    homeClubs: ["Real Madrid C.F."],
    yearOpened: 1947,
    images: [
      "https://images.unsplash.com/photo-1579952362224-4bb365ee5022?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80"
    ],
    mapCoordinates: { lat: 40.453054, lng: -3.688344 },
    ticketInfo: {
      generalAdmission: { priceLocal: 135, currency: "EUR", priceUSD: 146 },
      lowerTier: { priceLocal: 180, currency: "EUR", priceUSD: 194 },
      upperTier: { priceLocal: 135, currency: "EUR", priceUSD: 146 },
      premium: { priceLocal: 290, currency: "EUR", priceUSD: 313 },
      hospitality: { priceLocal: 1200, currency: "EUR", priceUSD: 1296 },
      vip: { priceLocal: 2500, currency: "EUR", priceUSD: 2700 },
      officialLink: "https://www.realmadrid.com/en/tickets",
      priceVariationNotes: "Prices increase by 100% to 300% for El Clásico or UEFA Champions League knockout stages. Resale platforms like StubHub or SeatPick are commonly used but command massive markups (up to €1,000+).",
      availabilityStatus: "Limited"
    },
    seatQuality: {
      atmosphereRating: 9.5,
      viewRating: 9.0,
      comfortRating: 8.5,
      weatherProtectionRating: 10.0,
      accessibilityRating: 9.0,
      overallRating: 9.2,
      recommendations: {
        bestAtmosphere: "Fondo Sur (Lower Tier - Grada Fans section). Loud, active chanting all 90 minutes.",
        bestValue: "Fondo Norte (Second Tier). Affordable tickets with a solid vertical angle on the pitch.",
        bestView: "Lateral Este or Lateral Oeste (Segunda Grada - Second Tier). Perfect TV-style viewing angle.",
        familyFriendly: "Lateral Este (Lower Tier). Calm environment close to family concessions."
      }
    },
    foodBeverage: {
      averageSpending: 12,
      dietaryOptions: {
        vegetarian: true,
        vegan: true,
        halal: true,
        glutenFree: true
      },
      popularItems: [
        { name: "Casa Dani Tortilla Slice", price: 5, tasteRating: 9.5, popularity: "High" },
        { name: "Joselito Jamón Ibérico Cone", price: 10, tasteRating: 9.0, popularity: "High" },
        { name: "Bocadillo de Calamares (Outside)", price: 7, tasteRating: 8.5, popularity: "High" },
        { name: "Kiosk Hot Dog", price: 6, tasteRating: 5.0, popularity: "Medium" }
      ]
    },
    vipExperience: {
      priceRange: "€1,200 - €3,500+",
      description: "Includes access to exclusive climate-controlled themed VIP lounges with gourmet buffets catered by Michelin-starred partners, open bar (serving real alcohol, which is otherwise banned in public stands), private entrances (Gate 0), hostesses, and direct outdoor padded seating.",
      benefits: [
        "Pre-match, halftime & post-match gourmet buffet",
        "Complimentary wine, beer, and spirits in VIP lounge",
        "Private VIP Entrance (Gate 0 / Preferencia)",
        "Padded executive seats with direct pitch views",
        "Dedicated hostess service",
        "Stadium tour pass included"
      ],
      verdict: "Highly worth it for a bucket-list match like El Clásico if general tickets are sold out, since it guarantees entry legally. For smaller games, general seats offer much better value.",
      rating: 9.0
    },
    overallScore: 9.1
  },
  {
    id: "wembley-stadium",
    name: "Wembley Stadium",
    slug: "wembley-stadium",
    location: {
      city: "London",
      country: "United Kingdom",
      address: "Wembley, London HA9 0WS"
    },
    capacity: 90000,
    homeClubs: ["England National Football Team"],
    yearOpened: 2007,
    images: [
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540747737956-3787217856d5?auto=format&fit=crop&w=1200&q=80"
    ],
    mapCoordinates: { lat: 51.556021, lng: -0.279519 },
    ticketInfo: {
      generalAdmission: { priceLocal: 45, currency: "GBP", priceUSD: 57 },
      lowerTier: { priceLocal: 65, currency: "GBP", priceUSD: 83 },
      upperTier: { priceLocal: 45, currency: "GBP", priceUSD: 57 },
      premium: { priceLocal: 120, currency: "GBP", priceUSD: 153 },
      hospitality: { priceLocal: 399, currency: "GBP", priceUSD: 510 },
      vip: { priceLocal: 899, currency: "GBP", priceUSD: 1150 },
      officialLink: "https://www.wembleystadium.com/tickets",
      priceVariationNotes: "Prices vary significantly for FA Cup Finals, Play-Off Finals, and concerts. Resale is heavily regulated via official channels but StubHub UK is popular with foreigners.",
      availabilityStatus: "Available"
    },
    seatQuality: {
      atmosphereRating: 8.5,
      viewRating: 9.5,
      comfortRating: 9.0,
      weatherProtectionRating: 9.0,
      accessibilityRating: 9.5,
      overallRating: 9.1,
      recommendations: {
        bestAtmosphere: "East/West Stands Lower Tier behind the goals during England internationals.",
        bestValue: "Category 3 Upper Tier (Level 5) near the center line. High up but excellent view.",
        bestView: "Club Wembley (Level 2). Premium height, cushioned seats.",
        familyFriendly: "Family Section in the North-West corner (Level 1)."
      }
    },
    foodBeverage: {
      averageSpending: 15,
      dietaryOptions: {
        vegetarian: true,
        vegan: true,
        halal: true,
        glutenFree: true
      },
      popularItems: [
        { name: "Wembley Beef Burger", price: 8.5, tasteRating: 7.2, popularity: "High" },
        { name: "Traditional Fish & Chips", price: 11.0, tasteRating: 8.0, popularity: "High" },
        { name: "Rollover Hot Dog", price: 6.8, tasteRating: 6.0, popularity: "High" },
        { name: "Vegan Falafel Wrap", price: 7.5, tasteRating: 7.5, popularity: "Medium" }
      ]
    },
    vipExperience: {
      priceRange: "£399 - £1,200+",
      description: "Access to the exclusive Club Wembley concourse, premium cushioned seating, fast-track entry gates, access to multiple bars and restaurants (like the Bobby Moore Club), and opportunities to see former legends.",
      benefits: [
        "Access to Club Wembley private concourse",
        "Complimentary meal in selected premium restaurants",
        "Padded seats on Level 2 (middle tier)",
        "Priority parking and fast-track turnstiles",
        "Official match programme",
        "Access to exclusive bars post-match"
      ],
      verdict: "Club Wembley memberships are a great long-term option for corporate use. Single matchday VIP is excellent for cup finals, but standard seats are comfortable enough for regular internationals.",
      rating: 8.8
    },
    overallScore: 8.8
  }
];

export const sampleReviews = [
  {
    id: "rev-1",
    stadiumId: "santiago-bernabeu",
    userId: "usr-1",
    userName: "Lucas G.",
    title: "Unbelievable renovation - El Clásico was electric!",
    content: "The retractable roof is an absolute masterpiece. Closed it during the match and the noise was deafening, the acoustics are now like an indoor arena. I had a tortilla slice at the Bernabéu Market and it was restaurant-grade. Deducted slightly because the stairs to the 4th amphitheater are incredibly steep.",
    ratings: {
      atmosphere: 10,
      seatQuality: 9,
      foodQuality: 9,
      foodValue: 7,
      cleanliness: 9,
      security: 9,
      accessibility: 9,
      vipExperience: 8,
      overall: 9.3
    },
    likes: ["usr-2", "usr-3"],
    comments: [
      {
        userId: "usr-2",
        userName: "Marc K.",
        content: "Totally agree on the stairs, felt like climbing a mountain but the view was still fantastic!",
        createdAt: "2026-05-12T19:40:00Z"
      }
    ],
    createdAt: "2026-05-12T18:30:00Z"
  },
  {
    id: "rev-2",
    stadiumId: "wembley-stadium",
    userId: "usr-2",
    userName: "Emma S.",
    title: "Great view, but expensive food",
    content: "Wembley has fantastic sightlines from every seat. Accessing the stadium via the Wembley Way is iconic. However, food prices inside are typical London highway robbery. £8.50 for a standard burger is excessive. Restrooms were clean and entry queue moved fast.",
    ratings: {
      atmosphere: 8,
      seatQuality: 9,
      foodQuality: 6,
      foodValue: 4,
      cleanliness: 9,
      security: 8,
      accessibility: 9,
      vipExperience: 7,
      overall: 7.8
    },
    likes: ["usr-1"],
    comments: [],
    createdAt: "2026-06-01T14:15:00Z"
  }
];

export const sampleUsers = [
  {
    id: "usr-admin",
    name: "Admin User",
    email: "admin@footyvenue.com",
    passwordHash: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // hashed version of 'password'
    role: "admin",
    favorites: ["santiago-bernabeu"],
    wishlist: ["wembley-stadium"],
    createdAt: "2026-01-01T00:00:00Z"
  },
  {
    id: "usr-1",
    name: "Lucas G.",
    email: "lucas@gmail.com",
    passwordHash: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // hashed version of 'password'
    role: "user",
    favorites: ["santiago-bernabeu"],
    wishlist: [],
    createdAt: "2026-02-15T12:00:00Z"
  }
];
