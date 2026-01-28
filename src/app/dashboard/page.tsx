
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { BookOpen, Clock, Award, TrendingUp, Play, MoreVertical } from "lucide-react";
import dbConnect from "@/lib/db";
import Course from "@/models/Course";
import User from "@/models/User";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import Link from "next/link";
import { authOptions } from "@/lib/auth";

async function getDashboardData(userId: string) {
    await dbConnect();

    // Fetch all courses
    const courses = await Course.find({}).lean();

    // Fetch user progress
    const user = await User.findById(userId).lean();

    return { courses, userProgress: user?.progress || [] };
}

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    // @ts-ignore
    const { courses, userProgress } = await getDashboardData(session.user.id);

    const firstName = session.user.name?.split(" ")[0] || "Student";

    // Calculate stats
    const coursesInProgress = userProgress.length;
    // Mock logic for other stats as we don't have historical tracking yet
    const hoursLearned = 12.5;
    const certificatesEarned = 0;
    const completionRate = 0;

    const stats = [
        { label: "Courses in Progress", value: coursesInProgress.toString(), icon: BookOpen, color: "text-blue-400" },
        { label: "Hours Learned", value: hoursLearned.toString(), icon: Clock, color: "text-purple-400" },
        { label: "Certificates Earned", value: certificatesEarned.toString(), icon: Award, color: "text-yellow-400" },
        { label: "Completion Rate", value: `${completionRate}%`, icon: TrendingUp, color: "text-green-400" },
    ];

    return (
        <div className="space-y-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-heading">Welcome back, {firstName}!</h1>
                    <p className="text-muted-foreground">Ready to continue your learning journey?</p>
                </div>
                <Button>Resume Learning</Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="hover:border-primary/20 transition-colors">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Course List Section (Now Real Data) */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Available Courses</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course: any) => {
                        // Find progress for this course
                        const progressRecord = userProgress.find((p: any) => p.courseId.toString() === course._id.toString());
                        const completedCount = progressRecord?.completedModules?.length || 0;
                        const totalModules = course.modules?.length || 0;
                        const progressPercent = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

                        return (
                            <Link href={`/course/${course._id}`} key={course._id}>
                                <div className="group cursor-pointer h-full">
                                    <Card className="overflow-hidden group-hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                                        <div className="relative h-48 w-full overflow-hidden">
                                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform scale-90 group-hover:scale-100 duration-300">
                                                <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                                                    <Play className="h-5 w-5 fill-white text-white ml-1" />
                                                </div>
                                            </div>
                                        </div>
                                        <CardContent className="p-5 flex-1 flex flex-col">
                                            <div className="flex justify-between items-start mb-2">
                                                <Badge variant="secondary" className="text-xs">{course.category}</Badge>
                                            </div>
                                            <h3 className="font-bold text-lg mb-1 line-clamp-1">{course.title}</h3>
                                            <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{course.description}</p>

                                            <div className="space-y-2 mt-auto">
                                                <div className="flex justify-between text-xs font-medium">
                                                    <span>{progressPercent}% Complete</span>
                                                    <span>{completedCount}/{totalModules} Modules</span>
                                                </div>
                                                <ProgressBar value={progressPercent} className="h-1.5" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </section>
        </div>
    );
}
