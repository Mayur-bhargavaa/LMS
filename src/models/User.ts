
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please provide a name"],
    },
    email: {
        type: String,
        required: [true, "Please provide an email"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "Please provide a password"],
    },
    bio: {
        type: String,
        default: "",
    },
    image: {
        type: String,
        default: "",
    },
    notifications: {
        marketing: { type: Boolean, default: false },
        security: { type: Boolean, default: true },
        updates: { type: Boolean, default: true },
    },
    security: {
        twoFactorEnabled: { type: Boolean, default: false },
    },
    billing: {
        plan: { type: String, default: "Free" },
        status: { type: String, default: "Active" },
        nextBillingDate: { type: Date },
    },
    progress: [
        {
            courseId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Course",
            },
            completedModules: [String], // Array of video URLs or module IDs
            lastPlayedModule: String,
        },
    ],
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);
