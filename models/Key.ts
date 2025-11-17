import mongoose, { Schema, models } from "mongoose";

const KeySchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    plan: { type: String, enum: ["basic", "pro"], required: true },
    duration: { type: String, enum: ["1d", "7d", "30d"], required: true },
    isUsed: { type: Boolean, default: false },
    assignedToUserId: { type: Schema.Types.ObjectId, ref: "User" },
    soldAt: { type: Date }
  },
  { timestamps: true }
);

export const Key = models.Key || mongoose.model("Key", KeySchema);
export type KeyDocument = mongoose.InferSchemaType<typeof KeySchema>;
