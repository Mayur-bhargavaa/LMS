import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import Course from "@/models/Course";
import User from "@/models/User";
import { authOptions } from "@/lib/auth";
import CoursesClient from "@/components/dashboard/CoursesClient";

async function getCoursesData(userId: string) {
    await dbConnect();

    // Fetch all courses
    const courses = await Course.find({}).lean();

    // Fetch user progress
    const user = await User.findById(userId).lean();
    const userProgress = user?.progress || [];

    // Combine course data with progress
    const processedCourses = courses.map((course: any) => {
        const progressRecord = userProgress.find((p: any) => p.courseId.toString() === course._id.toString());
        const completedCount = progressRecord?.completedModules?.length || 0;
        const totalModules = course.modules?.length || 0;
        const progressPercent = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

        return {
            ...course,
            _id: course._id.toString(),
            progress: progressPercent,
            completedModulesCount: completedCount,
            totalModulesCount: totalModules,
            // Ensure modules is serializable if needed, simple array is fine
            modules: course.modules.map((m: any) => ({ ...m, _id: m._id.toString() }))
        };
    });

    return processedCourses;
}

export default async function CoursesPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    // @ts-ignore
    const courses = await getCoursesData(session.user.id);

    return (
        <CoursesClient initialCourses={courses} />
    );
}
