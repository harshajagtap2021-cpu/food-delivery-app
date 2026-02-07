import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: String,
  Price: Number,
  img_path: String,
  description: String,
  resto_id:mongoose.Schema.Types.ObjectId
});

// Avoid model overwrite error in development
export default mongoose.models.Res || mongoose.model("Res", foodSchema);
