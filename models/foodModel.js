import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  path: { type: String, default: "" },
  description: { type: String, default: "" },

  // Parent reference
  restro_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Res",
    required: true
  }
}, { timestamps: true });

export default mongoose.models.Foods || mongoose.model("Foods", foodSchema);
