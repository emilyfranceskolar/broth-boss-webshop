import mongoose from "mongoose";
const { Schema } = mongoose;

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    image: {
      url: { type: String, required: true },
      alt: { type: String, required: true },
    },
    ingredients: { type: String, required: true },
    allergens: { type: [String], default: [] },
    sizeMl: { type: Number, required: true, enum: [500, 1000] },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);
