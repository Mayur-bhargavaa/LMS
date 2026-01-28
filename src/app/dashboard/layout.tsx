
import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
    title: "LMS - Dashboard",
    description: "Student Dashboard",
};

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Sidebar />
            <main className="pl-64 min-h-screen">
                <div className="container mx-auto p-8 pt-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
