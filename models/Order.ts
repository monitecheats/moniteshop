import mongoose, { Schema, models } from "mongoose";

const OrderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: String, enum: ["basic", "pro"], required: true },
    duration: { type: String, enum: ["1d", "7d", "30d"], required: true },
    price: { type: Number, required: true },
    keyCode: { type: String, required: true },
    downloadUrl: { type: String, default: "https://example.com/monite-download" }
  },
  { timestamps: true }
);

export const Order = models.Order || mongoose.model("Order", OrderSchema);
export type OrderDocument = mongoose.InferSchemaType<typeof OrderSchema>;
