import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please provide a resource title"],
    },
    type: {
        type: String, // e.g., 'PDF Guide', 'E-Book', 'Tool', 'Archive'
        required: true,
    },
    size: {
        type: String, // e.g., '2.4 MB', 'External Link'
        required: true,
    },
    url: {
        type: String, // URL to the resource file or external link
        required: true,
    },
    category: {
        type: String, // e.g., 'Development', 'Design' - for filtering if needed
        default: 'General'
    }
}, { timestamps: true });

export default mongoose.models.Resource || mongoose.model("Resource", ResourceSchema);
