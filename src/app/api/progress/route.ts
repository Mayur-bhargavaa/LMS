
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { courseId, moduleId } = await req.json();

        if (!courseId || !moduleId) {
            return NextResponse.json({ message: "Missing courseId or moduleId" }, { status: 400 });
        }

        await dbConnect();

        // @ts-ignore
        const userId = session.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // Find progress record for this course
        let progressIndex = user.progress.findIndex((p: any) => p.courseId.toString() === courseId);

        if (progressIndex === -1) {
            // Create new progress record
            user.progress.push({
                courseId,
                completedModules: [moduleId],
                lastPlayedModule: moduleId
            });
        } else {
            // Update existing record
            const progress = user.progress[progressIndex];
            if (!progress.completedModules.includes(moduleId)) {
                progress.completedModules.push(moduleId);
            }
            progress.lastPlayedModule = moduleId;
            user.progress[progressIndex] = progress; // Mongoose might need this to detect change in array element
        }

        await user.save();

        return NextResponse.json({ message: "Progress updated", progress: user.progress });
    } catch (error) {
        console.error("Progress Error", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
