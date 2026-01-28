
import mongoose from "mongoose";

const ModuleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    videoUrl: { type: String, required: true },
    duration: { type: String, required: true },
});

const CourseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please provide a course title"],
    },
    description: {
        type: String,
        required: [true, "Please provide a description"],
    },
    thumbnail: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    modules: [ModuleSchema],
    totalModules: {
        type: Number,
        default: function (this: any) {
            return this.modules ? this.modules.length : 0;
        }
    }
}, { timestamps: true });

export default mongoose.models.Course || mongoose.model("Course", CourseSchema);
