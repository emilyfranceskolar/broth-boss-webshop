import mongoose from "mongoose";
const { Schema } = mongoose;

const variantSchema = new Schema({
  sku: { type: String, required: true },
  sizeMl: { type: Number, required: true, enum: [500, 1000] },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, min: 0, default: 0 },
});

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
    isActive: { type: Boolean, default: true },
    variants: [variantSchema],
  },
  { timestamps: true },
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);
