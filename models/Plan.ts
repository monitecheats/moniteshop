import mongoose, { Schema, models } from "mongoose";

const PlanSchema = new Schema(
  {
    planId: { type: String, enum: ["basic", "pro"], required: true },
    duration: { type: String, enum: ["1d", "7d", "30d"], required: true },
    price: { type: Number, required: true }
  },
  { timestamps: true }
);

PlanSchema.index({ planId: 1, duration: 1 }, { unique: true });

export const Plan = models.Plan || mongoose.model("Plan", PlanSchema);
export type PlanDocument = mongoose.InferSchemaType<typeof PlanSchema>;
