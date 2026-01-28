
import mongoose from "mongoose";
import * as dotenv from "dotenv";
import Course from "../src/models/Course"; // Adjust path if needed or use relative
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Fix for __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load env vars
dotenv.config({ path: join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("MONGODB_URI is missing in .env");
    process.exit(1);
}

const main = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB via Seed Script");

        // Clear existing courses
        await Course.deleteMany({});
        console.log("Cleared existing courses");

        // Seed Data
        // YouTube videos for demonstration
        const courses = [
            {
                title: "Advanced React Patterns",
                description: "Master advanced React concepts including HOCs, Render Props, and Custom Hooks.",
                thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2670&auto=format&fit=crop",
                category: "Development",
                modules: [
                    { title: "Introduction to Patterns", videoUrl: "https://www.youtube.com/watch?v=0yzoAbrjV6k", duration: "10:00" }, // Jack Herrington - React Patterns
                    { title: "Render Props Explained", videoUrl: "https://www.youtube.com/watch?v=cd3P3yXyx30", duration: "15:30" }, // Michael Jackson - Never Write Another HoC
                    { title: "Custom Hooks Deep Dive", videoUrl: "https://www.youtube.com/watch?v=6ThXsUwLWqo", duration: "20:00" } // Ben Awad - Custom Hooks
                ]
            },
            {
                title: "UI/UX Design Mastery",
                description: "Learn how to design beautiful user interfaces and user experiences.",
                thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
                category: "Design",
                modules: [
                    { title: "Design Systems 101", videoUrl: "https://www.youtube.com/watch?v=M5d7Q7QLiso", duration: "12:00" }, // Figma - Design Systems
                    { title: "Color Theory", videoUrl: "https://www.youtube.com/watch?v=_2LLXnUdUIc", duration: "08:45" }, // DesignCourse - Color Theory
                    { title: "Typography Basics", videoUrl: "https://www.youtube.com/watch?v=sByzHoiYFX0", duration: "14:20" } // The Futur - Typography
                ]
            },
            {
                title: "Data Science Fundamentals",
                description: "Introduction to Data Science, Python, and Machine Learning basics.",
                thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                category: "Data",
                modules: [
                    { title: "What is Data Science?", videoUrl: "https://www.youtube.com/watch?v=KdgQvgE3ji4", duration: "05:50" }, // IBM Technology - Data Science
                    { title: "Python for Data Science", videoUrl: "https://www.youtube.com/watch?v=LHBE6Q9XlzI", duration: "45:00" }, // FreeCodeCamp - Python
                ]
            }
        ];

        await Course.insertMany(courses);
        console.log(`Seeded ${courses.length} courses successfully. (Total Modules: ${courses.reduce((acc, c) => acc + c.modules.length, 0)})`);

        process.exit(0);

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

main();
