
import dbConnect from "@/lib/db";
import Course from "@/models/Course";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import CoursePlayerClient from "@/components/course/CoursePlayerClient";

async function getCourseData(courseId: string, userId: string) {
    await dbConnect();

    const course = await Course.findById(courseId).lean();
    if (!course) return null;

    const user = await User.findById(userId).lean();
    const progressRecord = user?.progress?.find((p: any) => p.courseId.toString() === courseId);

    // Convert IDs to strings for serialization
    const serializedCourse = {
        ...course,
        _id: course._id.toString(),
        modules: course.modules.map((m: any) => ({
            ...m,
            _id: m._id.toString()
        }))
    };

    return {
        course: serializedCourse,
        completedModules: progressRecord?.completedModules || []
    };
}

export default async function CoursePage(props: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        redirect("/login");
    }

    const params = await props.params;

    // @ts-ignore
    const data = await getCourseData(params.id, session.user.id);

    if (!data || !data.course) {
        return <div>Course not found</div>;
    }

    // @ts-ignore
    return <CoursePlayerClient course={data.course} userId={session.user.id} initialProgress={data.completedModules} />;
}
