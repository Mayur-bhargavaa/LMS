"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, ExternalLink, Video, File, BookOpen, Search, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface Resource {
    _id: string;
    title: string;
    type: string;
    size: string;
    url: string;
    category: string;
}

interface ResourcesClientProps {
    initialResources: Resource[];
}

const getIconForType = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes("pdf") || t.includes("guide")) return FileText;
    if (t.includes("book")) return BookOpen;
    if (t.includes("tool") || t.includes("link")) return ExternalLink;
    if (t.includes("video")) return Video;
    return File;
};

const getColorForCategory = (category: string) => {
    switch (category.toLowerCase()) {
        case 'development': return "bg-blue-500/10 text-blue-500";
        case 'design': return "bg-purple-500/10 text-purple-500";
        case 'data': return "bg-green-500/10 text-green-500";
        case 'marketing': return "bg-yellow-500/10 text-yellow-500";
        default: return "bg-gray-500/10 text-gray-500";
    }
};

export default function ResourcesClient({ initialResources }: ResourcesClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Extract unique categories
    const categories = ["All", ...Array.from(new Set(initialResources.map(r => r.category)))];

    const filteredResources = initialResources.filter(resource => {
        const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            resource.type.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || resource.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-heading">Resources</h1>
                    <p className="text-muted-foreground">Downloads, guides, and external tools for your learning.</p>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-2 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search resources..."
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

            {filteredResources.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                    <p>No resources found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AnimatePresence>
                        {filteredResources.map((resource, index) => {
                            const Icon = getIconForType(resource.type);
                            const colorClass = getColorForCategory(resource.category);

                            return (
                                <motion.div
                                    key={resource._id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Card className="hover:border-primary/20 transition-colors cursor-pointer group h-full">
                                        <CardContent className="p-6 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className={`h-12 w-12 rounded-lg ${colorClass} flex items-center justify-center shrink-0`}>
                                                    <Icon className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors line-clamp-1">{resource.title}</h3>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <Badge variant="secondary" className="text-xs font-normal">{resource.type}</Badge>
                                                        <span className="text-xs text-muted-foreground">{resource.size}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" asChild>
                                                <a href={resource.url || "#"} target="_blank" rel="noopener noreferrer">
                                                    <Download className="h-4 w-4" />
                                                </a>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
