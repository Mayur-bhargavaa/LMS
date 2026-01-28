
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";

const courses = [
  {
    title: "Advanced React Patterns",
    category: "Development",
    students: "12k+",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2670&auto=format&fit=crop",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "UI/UX Design Mastery",
    category: "Design",
    students: "8.5k+",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
    color: "from-pink-500/20 to-rose-500/20"
  },
  {
    title: "Data Science Fundamentals",
    category: "Data",
    students: "15k+",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    color: "from-emerald-500/20 to-teal-500/20"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="glass" className="mb-6 px-4 py-1.5 text-sm uppercase tracking-wide">
                Reimagining Education
              </Badge>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Learn Anything. <br />
              <span className="text-primary italic">Anywhere.</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              An immersive learning platform designed for the modern era.
              Master new skills with interactive courses, real-time feedback, and a community of experts.
            </motion.p>

            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button size="lg" className="h-12 px-8 text-base">
                Start Learning Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="glass" className="h-12 px-8 text-base">
                <Play className="mr-2 h-4 w-4 fill-current" />
                Watch Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Cards Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className={`relative rounded-2xl p-[1px] bg-gradient-to-b ${course.color} transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/10`}>
                  <Card className="h-full border-0 bg-black/40 backdrop-blur-xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardContent className="p-0">
                      <div className="relative h-48 w-full overflow-hidden">
                        {/* Placeholder Image / Gradient if image fails */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                        />
                        <Badge className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border-0">
                          {course.category}
                        </Badge>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-1 text-yellow-400">
                            <Star className="h-4 w-4 fill-current" />
                            <span className="text-sm font-medium text-white">{course.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{course.students} Students</span>
                        </div>
                        <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-4">
                          <Badge variant="secondary" className="text-xs font-normal">Beginner</Badge>
                          <Badge variant="secondary" className="text-xs font-normal">12h 30m</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Value Props */}
      <section className="py-20 bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { title: "Expert Instructors", desc: "Learn from industry leaders and professionals." },
              { title: "Interactive Learning", desc: "Hands-on projects and real-time quizzes." },
              { title: "Lifetime Access", desc: "Learn at your own pace, anytime, anywhere." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
