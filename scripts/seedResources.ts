import mongoose from "mongoose";
import * as dotenv from "dotenv";
import Resource from "../src/models/Resource";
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
        console.log("Connected to MongoDB for Resources Seeding");

        // Clear existing resources
        await Resource.deleteMany({});
        console.log("Cleared existing resources");

        const resources = [
            {
                title: "React Cheatsheet 2024",
                type: "PDF Guide",
                size: "2.4 MB",
                url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                category: "Development"
            },
            {
                title: "UI Design Principles E-Book",
                type: "E-Book",
                size: "15 MB",
                url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                category: "Design"
            },
            {
                title: "Data Structures Visualizer",
                type: "Tool",
                size: "External Link",
                url: "https://visualgo.net/en",
                category: "Development"
            },
            {
                title: "Course Source Code",
                type: "Archive",
                size: "45 MB",
                url: "https://github.com/facebook/react/archive/refs/heads/main.zip",
                category: "Development"
            },
            {
                title: "Figma Keyboard Shortcuts",
                type: "Reference",
                size: "1.2 MB",
                url: "https://help.figma.com/hc/en-us/article_attachments/360098363713/Figma_Keyboard_Shortcuts_MacOS.pdf",
                category: "Design"
            },
            {
                title: "Python 101 Cheat Sheet",
                type: "PDF Guide",
                size: "3.5 MB",
                url: "https://www.python.org/doc/essays/ppt/lutz/py101.pdf",
                category: "Data"
            }
        ];

        await Resource.insertMany(resources);
        console.log(`Seeded ${resources.length} resources successfully.`);

        process.exit(0);

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

main();
