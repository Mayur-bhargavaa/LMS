"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, BookOpen, Clock, Play } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import Link from "next/link";

interface Course {
    _id: string;
    title: string;
    description: string;
    thumbnail: string;
    category: string;
    modules: any[];
    progress: number;
    completedModulesCount: number;
    totalModulesCount: number;
}

interface CoursesClientProps {
    initialCourses: Course[];
}

export default function CoursesClient({ initialCourses }: CoursesClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Extract unique categories
    const categories = ["All", ...Array.from(new Set(initialCourses.map(c => c.category)))];

    // Filter courses
    const filteredCourses = initialCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-heading">My Courses</h1>
                    <p className="text-muted-foreground">Manage and continue your learning journey.</p>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-2 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search courses..."
                            className="pl-9"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        {categories.map(category => (
                            <Button
                                key={category}
                                variant={selectedCategory === category ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedCategory(category)}
                                className="whitespace-nowrap"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            {filteredCourses.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                    <p>No courses found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredCourses.map((course, index) => (
                            <motion.div
                                key={course._id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                className="group cursor-pointer h-full"
                            >
                                <Link href={`/course/${course._id}`} className="block h-full">
                                    <Card className="overflow-hidden h-full flex flex-col hover:border-primary/50 transition-all duration-300">
                                        <div className="relative h-48 w-full overflow-hidden">
                                            <img
                                                src={course.thumbnail}
                                                alt={course.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform scale-90 group-hover:scale-100 duration-300">
                                                <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                                                    <Play className="h-5 w-5 fill-white text-white ml-1" />
                                                </div>
                                            </div>
                                            <Badge className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border-0">
                                                {course.category}
                                            </Badge>
                                        </div>
                                        <CardContent className="flex-1 p-6 flex flex-col">
                                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">{course.title}</h3>
                                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{course.description}</p>

                                            <div className="mt-auto space-y-4">
                                                {course.progress > 0 ? (
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between text-xs font-medium text-muted-foreground">
                                                            <span>{course.progress}% Complete</span>
                                                            <span>{course.completedModulesCount}/{course.totalModulesCount} Modules</span>
                                                        </div>
                                                        <ProgressBar value={course.progress} className="h-1.5" />
                                                    </div>
                                                ) : (
                                                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80">Start Course</Button>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
