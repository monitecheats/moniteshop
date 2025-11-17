import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    acceptedTermsAt: { type: Date, required: true },
    acceptedPrivacyAt: { type: Date, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" }
  },
  { timestamps: true }
);

export const User = models.User || mongoose.model("User", UserSchema);
export type UserDocument = mongoose.InferSchemaType<typeof UserSchema>;
