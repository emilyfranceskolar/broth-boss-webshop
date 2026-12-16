import mongoose from "mongoose";
import connectDB from "../lib/mongodb.js";
import Product from "../models/product.ts";

const products = [
  {
    name: "Beef Broth 500 ml",
    slug: "beef-broth-500",
    description: "Slow-simmered beef bone broth",
    image: {
      url: "/images/beef-broth.jpg",
      alt: "A picture of 500ml beef broth",
    },
    ingredients:
      "Water, red wine, beef bones, tomato paste, onion, carrots, potatoes, bay leaves, black peppercorns",
    allergens: ["carrots"],
    sizeMl: 500,
    price: 6000,
    stock: 20,
  },
  {
    name: "Beef Broth 1 liter",
    slug: "beef-broth-1000",
    description: "Slow-simmered beef bone broth",
    image: {
      url: "/images/beef-broth2.jpg",
      alt: "A picture with 1 liter beef broth",
    },
    ingredients:
      "Water, red wine, beef bones, tomato paste, onion, carrots, potatoes, bay leaves, black peppercorns",
    allergens: ["Carrots"],
    sizeMl: 1000,
    price: 12000,
    stock: 20,
  },

  {
    name: "Pork Broth 500 ml",
    slug: "pork-broth-500",
    description: "Pork bone broth, slow-cooked for 6 hours.",
    image: {
      url: "/images/pork-broth.jpg",
      alt: "A picture of 500 ml pork broth",
    },
    ingredients:
      "Water, red wine, pork knuckle or shank, lemon, tomato paste, onions, leeks, bay leaves, allspice berries",
    allergens: ["Leeks"],
    sizeMl: 500,
    price: 5000,
    stock: 20,
  },
  {
    name: "Pork Broth 1 liter",
    slug: "pork-broth-1000",
    description: "Slow-simmered pork bone broth, cooked for 6 hrs.",
    image: {
      url: "/images/pork-broth2.jpg",
      alt: "A picture of 1 liter pork broth",
    },
    ingredients:
      "Water, red wine, pork knuckle or shank, lemon, tomato paste, onions, leeks, bay leaves, allspice berries",
    allergens: ["Leeks"],
    sizeMl: 1000,
    price: 10000,
    stock: 20,
  },

  {
    name: "Vegetable Broth 500 ml",
    slug: "vegetable-broth-500",
    description:
      "Slow-simmered vegetable broth made from fresh greens and herbs",
    image: {
      url: "/images/veg-broth.jpg",
      alt: "A picture of 500ml vegetable broth",
    },
    ingredients:
      "Water, white wine, carrots, celeriac, rutabaga, bay leaf, black peppercorns",
    allergens: ["carrots, celeriac, rutabaga"],
    sizeMl: 500,
    price: 5000,
    stock: 20,
  },
  {
    name: "Vegetable Broth 1 liter",
    slug: "vegetable-broth-1000",
    description: "Slow-cooked vegetable broth with seasonal greens and herbs",
    image: {
      url: "/images/veg-broth2.jpg",
      alt: "A picture of 1 liter vegetable broth",
    },
    ingredients:
      "Water, white wine, carrots, celeriac, rutabaga, bay leaf, black peppercorns",
    allergens: ["carrots, celeriac, rutabaga"],
    sizeMl: 1000,
    price: 9000,
    stock: 20,
  },
];

await connectDB();
await Product.deleteMany({});
await Product.insertMany(products);
console.log("Seeded", products.length, "products");
await mongoose.disconnect();
