
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  city: String,
  address: String,
  contact: String
}, { timestamps: true });

const UserModel = mongoose.models.User || mongoose.model("User", UserSchema);
export default UserModel;
