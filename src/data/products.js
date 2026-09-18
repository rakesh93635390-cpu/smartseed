const products = [
  {
    id: 1,
    name: "Butterhead Lettuce Seeds",
    category: "Salad Seeds",
    type: "seed",
    price: 149,
    rating: 4.8,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=800&q=80",
    description:
      "Fresh butterhead lettuce seeds perfect for home gardens and containers.",
    growingInfo:
      "Sow the seeds in well-drained soil and keep the soil consistently moist. Thin the seedlings after germination.",
    sunlight: "4–6 hours of sunlight",
    water: "Regular watering",
    season: "Winter, Spring",
    harvestTime: "45–55 days",
  },

  {
    id: 2,
    name: "Fresh Coriander Seeds",
    category: "Herb Seeds",
    type: "seed",
    price: 99,
    rating: 4.7,
    reviews: 98,
    image:
      "https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=800&q=80",
    description:
      "Aromatic coriander seeds suitable for growing fresh herbs at home.",
    growingInfo:
      "Sow directly into loose, well-drained soil. Keep the soil slightly moist during germination.",
    sunlight: "4–6 hours of sunlight",
    water: "Moderate watering",
    season: "Winter, Spring",
    harvestTime: "30–45 days",
  },

  {
    id: 3,
    name: "Cherry Tomato Seeds",
    category: "Vegetable Seeds",
    type: "seed",
    price: 129,
    rating: 4.6,
    reviews: 87,
    image:
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
    description:
      "Sweet cherry tomato seeds ideal for containers, balconies and home gardens.",
    growingInfo:
      "Plant seeds in nutrient-rich soil and provide support as the plant grows.",
    sunlight: "6–8 hours of sunlight",
    water: "Regular watering",
    season: "Summer, Spring",
    harvestTime: "60–80 days",
  },

  {
    id: 4,
    name: "Red Radish Seeds",
    category: "Salad Seeds",
    type: "seed",
    price: 89,
    rating: 4.7,
    reviews: 76,
    image:
      "https://images.unsplash.com/photo-1593020642265-1f6b3e3a0c7c?auto=format&fit=crop&w=800&q=80",
    description:
      "Fast-growing red radish seeds perfect for fresh salads and home gardens.",
    growingInfo:
      "Sow directly into loose soil and avoid overcrowding. Harvest when the roots reach the desired size.",
    sunlight: "4–6 hours of sunlight",
    water: "Regular watering",
    season: "Winter, Spring",
    harvestTime: "25–35 days",
  },

  {
    id: 5,
    name: "Spinach Green Seeds",
    category: "Salad Seeds",
    type: "seed",
    price: 109,
    rating: 4.8,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80",
    description:
      "Nutrient-rich spinach seeds for growing fresh leafy greens at home.",
    growingInfo:
      "Plant in fertile, well-drained soil. Keep the soil moist and harvest outer leaves regularly.",
    sunlight: "4–6 hours of sunlight",
    water: "Regular watering",
    season: "Winter, Spring",
    harvestTime: "35–50 days",
  },

  {
    id: 6,
    name: "Fresh Mint Seeds",
    category: "Herb Seeds",
    type: "seed",
    price: 119,
    rating: 4.5,
    reviews: 64,
    image:
      "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=800&q=80",
    description:
      "Fragrant mint seeds for growing fresh herbs in pots and garden spaces.",
    growingInfo:
      "Use moist, well-drained soil and provide enough space for the plant to spread.",
    sunlight: "3–5 hours of sunlight",
    water: "Frequent watering",
    season: "Spring, Monsoon",
    harvestTime: "60–90 days",
  },

  {
    id: 7,
    name: "Microgreens Seed Mix",
    category: "Salad Seeds",
    type: "seed",
    price: 179,
    rating: 4.9,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1515471209610-dae1c92d8777?auto=format&fit=crop&w=800&q=80",
    description:
      "A nutritious mix of seeds for growing fresh microgreens indoors.",
    growingInfo:
      "Spread seeds evenly over moist growing medium. Keep them moist and provide bright indirect light.",
    sunlight: "Bright indirect light",
    water: "Light daily watering",
    season: "All seasons",
    harvestTime: "7–14 days",
  },

  {
    id: 8,
    name: "Marigold Flower Seeds",
    category: "Flower Seeds",
    type: "seed",
    price: 99,
    rating: 4.6,
    reviews: 71,
    image:
      "https://images.unsplash.com/photo-1597848212624-e19c5e9d7f6d?auto=format&fit=crop&w=800&q=80",
    description:
      "Bright marigold flower seeds that add vibrant color to your garden.",
    growingInfo:
      "Sow seeds in fertile soil and place them where they receive plenty of sunlight.",
    sunlight: "6–8 hours of sunlight",
    water: "Moderate watering",
    season: "Summer, Monsoon",
    harvestTime: "50–70 days",
  },

  {
    id: 9,
    name: "Strawberry Seeds",
    category: "Fruit Seeds",
    type: "seed",
    price: 199,
    rating: 4.5,
    reviews: 59,
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80",
    description:
      "Sweet strawberry seeds for growing delicious berries in containers or gardens.",
    growingInfo:
      "Use nutrient-rich soil with good drainage. Keep the growing medium moist without waterlogging.",
    sunlight: "6–8 hours of sunlight",
    water: "Regular watering",
    season: "Winter",
    harvestTime: "4–6 months",
  },

  {
    id: 10,
    name: "Aloe Vera Plant",
    category: "Indoor Plants",
    type: "plant",
    price: 249,
    rating: 4.8,
    reviews: 143,
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=800&q=80",
    description:
      "Low-maintenance aloe vera plant perfect for homes, balconies and workspaces.",
    growingInfo:
      "Plant in well-draining soil and allow the soil to dry between watering sessions.",
    sunlight: "4–6 hours of indirect sunlight",
    water: "Low watering",
    season: "All seasons",
    harvestTime: "Mature leaves in 6–12 months",
  },

  {
    id: 11,
    name: "Snake Plant",
    category: "Indoor Plants",
    type: "plant",
    price: 399,
    rating: 4.9,
    reviews: 187,
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2c6f?auto=format&fit=crop&w=800&q=80",
    description:
      "A stylish and hardy indoor plant that is easy to maintain.",
    growingInfo:
      "Use a well-draining potting mix and avoid overwatering. Suitable for beginners.",
    sunlight: "Low to bright indirect light",
    water: "Low watering",
    season: "All seasons",
    harvestTime: "Slow-growing perennial",
  },

  {
    id: 12,
    name: "Peace Lily Plant",
    category: "Indoor Plants",
    type: "plant",
    price: 449,
    rating: 4.7,
    reviews: 102,
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=800&q=80",
    description:
      "Elegant flowering indoor plant that brings a fresh natural feel to interiors.",
    growingInfo:
      "Keep the soil slightly moist and place the plant in bright filtered light.",
    sunlight: "Bright indirect sunlight",
    water: "Moderate watering",
    season: "Spring, Summer",
    harvestTime: "Flowering throughout growing season",
  },

  {
    id: 13,
    name: "Rose Plant",
    category: "Outdoor Plants",
    type: "plant",
    price: 499,
    rating: 4.8,
    reviews: 91,
    image:
      "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&w=800&q=80",
    description:
      "Beautiful flowering rose plant suitable for balconies, terraces and gardens.",
    growingInfo:
      "Plant in fertile soil with good drainage. Prune regularly to encourage healthy flowering.",
    sunlight: "6–8 hours of sunlight",
    water: "Regular watering",
    season: "Winter, Spring",
    harvestTime: "Flowers in 8–12 weeks",
  },

  {
    id: 14,
    name: "Terracotta Garden Pot",
    category: "Gardening Products",
    type: "gardening",
    price: 299,
    rating: 4.6,
    reviews: 82,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
    description:
      "Classic terracotta pot with excellent drainage for indoor and outdoor plants.",
    growingInfo:
      "Choose a pot size according to the plant's root system and ensure drainage holes are clear.",
    sunlight: "Depends on the plant",
    water: "Depends on the plant",
    season: "All seasons",
    harvestTime: "Not applicable",
  },

  {
    id: 15,
    name: "Organic Gardening Soil",
    category: "Gardening Products",
    type: "gardening",
    price: 349,
    rating: 4.7,
    reviews: 96,
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80",
    description:
      "Rich organic soil mix designed to support healthy plant growth.",
    growingInfo:
      "Use directly in pots, containers or garden beds. Mix with compost when needed.",
    sunlight: "Depends on the plant",
    water: "Depends on the plant",
    season: "All seasons",
    harvestTime: "Not applicable",
  },

  {
    id: 16,
    name: "Gardening Hand Tool Set",
    category: "Gardening Products",
    type: "gardening",
    price: 599,
    rating: 4.8,
    reviews: 134,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80",
    description:
      "Essential hand tools for planting, pruning, digging and everyday gardening.",
    growingInfo:
      "Clean and dry tools after use. Store them in a dry place to maintain their condition.",
    sunlight: "Not applicable",
    water: "Not applicable",
    season: "All seasons",
    harvestTime: "Not applicable",
  },
];

export default products;