import mongoose from "mongoose";
import connectDB from "../lib/mongodb.js";
import Product from "../models/Product.ts";

const products = [
  {
    name: "Beef Broth",
    slug: "beef-broth",
    description: "Slow-simmered beef bone broth",
    image: { url: "/images/beef-broth.jpg", alt: "A jar of beef broth" },
    ingredients:
      "Vatten, rödvin, nötköttsben, tomatpuré, lök, morötter, potatis, lagerblad, pepparkorn",
    allergens: ["morötter"],
    variants: [
      { sku: "BEEF-500", sizeMl: 500, price: 6000, stock: 20 },
      { sku: "BEEF-1000", sizeMl: 1000, price: 12000, stock: 20 },
    ],
  },
  {
    name: "Pork Broth",
    slug: "pork-broth",
    description: "Slow-simmered beef bone broth",
    image: { url: "/images/pork-broth.jpg", alt: "A jar of pork broth" },
    ingredients:
      "Vatten, rödvin, grisben, tomatpuré, lök, morötter, potatis, lagerblad, pepparkorn",
    allergens: ["morötter"],
    variants: [
      { sku: "PORK-500", sizeMl: 500, price: 5000, stock: 20 },
      { sku: "PORK-1000", sizeMl: 1000, price: 10000, stock: 20 },
    ],
  },
  {
    name: "Vegetable Broth",
    slug: "vegetable-broth",
    description: "Slow-simmered beef bone broth",
    image: {
      url: "/images/vegetable-broth.jpg",
      alt: "A jar of vegetable broth",
    },
    ingredients:
      "Vatten, morötter, rotselleri, kålrot,  bay leaf, pepper corns",
    allergens: ["carrots"],
    variants: [
      { sku: "VEG-500", sizeMl: 500, price: 5000, stock: 20 },
      { sku: "VEG-1000", sizeMl: 1000, price: 900, stock: 20 },
    ],
  },
];

await connectDB();
await Product.deleteMany({});
await Product.insertMany(products);
console.log("Seeded", products.length, "products");
await mongoose.disconnect();
