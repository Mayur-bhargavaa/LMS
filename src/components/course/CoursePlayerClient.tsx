
"use client";

import { useState, useEffect } from "react";

import { CheckCircle, Lock, Play, ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface Module {
    _id: string;
    title: string;
    videoUrl: string;
    duration: string;
}

interface Course {
    _id: string;
    title: string;
    modules: Module[];
}

interface CoursePlayerClientProps {
    course: Course;
    userId: string;
    initialProgress: string[]; // Array of completed module IDs
}

export default function CoursePlayerClient({ course, userId, initialProgress }: CoursePlayerClientProps) {
    // Determine first unlocked module or last played
    // For simplicity, find the first module not in completed list, or the last one if all completed.
    // Or just start from 0 if no progress.

    const [completedModules, setCompletedModules] = useState<string[]>(initialProgress);
    const [activeModuleIndex, setActiveModuleIndex] = useState(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isClient, setIsClient] = useState(false);
    const [videoDuration, setVideoDuration] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
        // Logic to set initial active module based on progress
        if (initialProgress.length > 0) {
            // Find the index of the first uncompleted module
            const firstUncompleted = course.modules.findIndex(m => !initialProgress.includes(m._id));
            if (firstUncompleted !== -1) {
                setActiveModuleIndex(firstUncompleted);
            } else {
                // All completed, show last
                setActiveModuleIndex(course.modules.length - 1);
            }
        }
    }, [initialProgress, course.modules]);

    const activeModule = course.modules[activeModuleIndex];

    useEffect(() => {
        console.log("Current Module Data:", activeModule);
    }, [activeModule]);

    // Reset duration when module changes
    useEffect(() => {
        setVideoDuration(null);
    }, [activeModuleIndex]);



    const formatDuration = (seconds: number) => {
        const date = new Date(seconds * 1000);
        const hh = date.getUTCHours();
        const mm = date.getUTCMinutes();
        const ss = date.getUTCSeconds().toString().padStart(2, '0');
        if (hh) {
            return `${hh}:${mm.toString().padStart(2, '0')}:${ss}`;
        }
        return `${mm}:${ss}`;
    };

    // Calculate if a module is locked
    const isModuleLocked = (index: number) => {
        if (index === 0) return false;
        // Module is locked if the previous module is not in completedModules
        const prevModuleId = course.modules[index - 1]._id;
        return !completedModules.includes(prevModuleId);
    };

    const handleModuleComplete = async () => {
        if (completedModules.includes(activeModule._id)) return; // Already completed

        try {
            const res = await fetch("/api/progress", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ courseId: course._id, moduleId: activeModule._id }),
            });

            if (res.ok) {
                setCompletedModules(prev => [...prev, activeModule._id]);
                // Optional: Auto move to next module
            }
        } catch (error) {
            console.error("Failed to update progress", error);
        }
    };

    const onVideoEnded = () => {
        handleModuleComplete();
    };

    if (!isClient) return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            {/* Header */}
            <header className="h-16 border-b border-white/10 flex items-center px-4 bg-background/80 backdrop-blur-md z-20">
                <Link href="/dashboard" className="mr-4">
                    <Button variant="ghost" size="icon">
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <h1 className="font-bold font-heading text-lg truncate flex-1">{course.title}</h1>

                <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="hidden md:flex">
                        {completedModules.length} / {course.modules.length} Completed
                    </Badge>
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden relative">
                {/* Main Video Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center">
                    <div className="w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative border border-white/10">
                        <video
                            key={activeModule._id}
                            src={activeModule.videoUrl}
                            className="w-full h-full"
                            controls
                            autoPlay={false}
                            onEnded={onVideoEnded}
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div className="w-full max-w-5xl mt-6 flex flex-col md:flex-row justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">{activeModule.title}</h2>
                            <p className="text-muted-foreground">{videoDuration || activeModule.duration} • Module {activeModuleIndex + 1}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="lg"
                                onClick={handleModuleComplete}
                                disabled={completedModules.includes(activeModule._id)}
                                className={completedModules.includes(activeModule._id) ? "bg-green-600/20 text-green-500 hover:bg-green-600/30" : ""}
                            >
                                {completedModules.includes(activeModule._id) ? (
                                    <>
                                        <CheckCircle className="mr-2 h-4 w-4" />
                                        Completed
                                    </>
                                ) : (
                                    "Mark as Complete"
                                )}
                            </Button>
                            {activeModuleIndex < course.modules.length - 1 && (
                                <Button
                                    variant="outline"
                                    size="lg"
                                    disabled={isModuleLocked(activeModuleIndex + 1)}
                                    onClick={() => setActiveModuleIndex(prev => prev + 1)}
                                >
                                    Next Lesson <ChevronRight className="ml-2 h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                </main>

                {/* Sidebar */}
                <AnimatePresence>
                    {(sidebarOpen || (typeof window !== 'undefined' && window.innerWidth >= 768)) && (
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="absolute md:relative right-0 top-0 h-full w-full md:w-80 bg-background/95 backdrop-blur-xl border-l border-white/10 z-10 flex flex-col"
                        >
                            <div className="p-4 border-b border-white/10">
                                <h3 className="font-bold">Course Content</h3>
                            </div>
                            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                                {course.modules.map((module, index) => {
                                    const locked = isModuleLocked(index);
                                    const active = activeModuleIndex === index;
                                    const completed = completedModules.includes(module._id);

                                    return (
                                        <button
                                            key={module._id}
                                            onClick={() => !locked && setActiveModuleIndex(index)}
                                            disabled={locked}
                                            className={cn(
                                                "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all",
                                                active ? "bg-primary/20 border border-primary/20" : "hover:bg-white/5",
                                                locked ? "opacity-50 cursor-not-allowed grayscale" : "cursor-pointer"
                                            )}
                                        >
                                            <div className="shrink-0 mt-1">
                                                {locked ? (
                                                    <Lock className="h-4 w-4 text-muted-foreground" />
                                                ) : completed ? (
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <Play className={cn("h-4 w-4", active ? "text-primary fill-current" : "text-muted-foreground")} />
                                                )}
                                            </div>
                                            <div>
                                                <p className={cn("text-sm font-medium line-clamp-2", active ? "text-white" : "text-muted-foreground")}>
                                                    {index + 1}. {module.title}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-1">{module.duration}</p>
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </motion.aside>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
