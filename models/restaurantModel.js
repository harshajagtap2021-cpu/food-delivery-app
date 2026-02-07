import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  city: String,
  address: String,
  contact: String,
  // Child reference
    foods_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Foods",
      required: false
    }
});

// Avoid model overwrite error in development
export default mongoose.models.Res || mongoose.model("Res", restaurantSchema);
