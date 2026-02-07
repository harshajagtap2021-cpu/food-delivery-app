import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
    },
    user_name: {
      type: String,
      required: true,
    },
    res_id: {
      type: String,
      required: true,
    },
    restaurant_name: {
      type: String,
      required: true,
    },
    foodItems: [
      {
        foodId: String,
        name: String,
        price: Number,
        qty: Number,
      },
    ],
   
    deliveryBoy_Id: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "confirm",
    },
    contact: String,
    address: String,
    city: String,
    total: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const OrderModel =
  mongoose.models.Order || mongoose.model("Order", OrderSchema);

export default OrderModel;
