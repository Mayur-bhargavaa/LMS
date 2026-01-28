
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
    return (
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/60 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                        <GraduationCap className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold font-heading tracking-tight">LMS</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
                    <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Testimonials</Link>
                    <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="hidden md:block">
                        <span className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Log in</span>
                    </Link>
                    <Link href="/dashboard">
                        <Button>Get Started</Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
