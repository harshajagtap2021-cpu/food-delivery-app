import mongoose from "mongoose";

const deliverySchema = new mongoose.Schema({
  name: String,
  mobile: { type: String, unique: true },
  password: String,
  city: String,
  address: String,
});

export default mongoose.models.Delivery ||
  mongoose.model("Delivery", deliverySchema);
