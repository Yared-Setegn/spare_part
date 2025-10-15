import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  products: [
    {
      name: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      image: { type: String }, // ✅ Not required to prevent errors if missing
    },
  ],
  address: { type: String, required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, default: "Pending" },
});

export default mongoose.model("Order", OrderSchema);
