"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, CreditCard, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useRouter } from "next/navigation";

interface SettingsClientProps {
    user: {
        name: string;
        email: string;
        bio?: string;
        image?: string;
        notifications: {
            marketing: boolean;
            security: boolean;
            updates: boolean;
        };
        security: {
            twoFactorEnabled: boolean;
        };
        billing: {
            plan: string;
            status: string;
            nextBillingDate: string | null;
        };
    }
}

export default function SettingsClient({ user }: SettingsClientProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("Profile");
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    // Form States
    const [formData, setFormData] = useState({
        name: user.name || "",
        email: user.email || "",
        bio: user.bio || "",
    });

    const [notifPreferences, setNotifPreferences] = useState(user.notifications);
    const [securitySettings, setSecuritySettings] = useState(user.security);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNotifChange = (key: keyof typeof notifPreferences) => {
        setNotifPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSecurityChange = (key: keyof typeof securitySettings) => {
        setSecuritySettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        setMessage(null);

        try {
            const payload = {
                ...formData,
                notifications: notifPreferences,
                security: securitySettings
            };

            const res = await fetch("/api/user/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Failed to update profile");

            setMessage({ type: 'success', text: "Settings updated successfully!" });
            router.refresh();
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .substring(0, 2);
    };

    const tabs = [
        { label: "Profile", icon: User },
        { label: "Notifications", icon: Bell },
        { label: "Security", icon: Shield },
        { label: "Billing", icon: CreditCard },
    ];

    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold font-heading">Settings</h1>
                <p className="text-muted-foreground">Manage your account preferences and profile.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Sidebar Tabs */}
                <div className="md:col-span-3 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.label}
                            onClick={() => setActiveTab(tab.label)}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === tab.label ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-white/5"}`}
                        >
                            <tab.icon className="h-4 w-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="md:col-span-9 space-y-6">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>{activeTab} Settings</CardTitle>
                                <CardDescription>Manage your {activeTab.toLowerCase()} details.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">

                                {activeTab === "Profile" && (
                                    <>
                                        <div className="flex items-center gap-6">
                                            <div className="h-20 w-20 rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold border border-white/10">
                                                {getInitials(formData.name)}
                                            </div>
                                            <div>
                                                <Button variant="outline" size="sm" className="mb-2" disabled>Change Avatar</Button>
                                                <p className="text-xs text-muted-foreground">Avatar upload coming soon.</p>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Full Name</label>
                                            <Input name="name" value={formData.name} onChange={handleChange} />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Email Address</label>
                                            <Input name="email" value={formData.email} onChange={handleChange} />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Bio</label>
                                            <textarea
                                                name="bio"
                                                className="flex min-h-[80px] w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm focus-visible:outline-none focus:bg-white/10"
                                                value={formData.bio}
                                                onChange={handleChange}
                                                placeholder="Tell us about yourself"
                                            />
                                        </div>
                                    </>
                                )}

                                {activeTab === "Notifications" && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                            <div>
                                                <h3 className="font-medium">Marketing Emails</h3>
                                                <p className="text-xs text-muted-foreground">Receive updates about new features and promotions.</p>
                                            </div>
                                            <div className="flex items-center h-6">
                                                <Switch
                                                    checked={notifPreferences.marketing}
                                                    onCheckedChange={() => handleNotifChange("marketing")}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                            <div>
                                                <h3 className="font-medium">Security Alerts</h3>
                                                <p className="text-xs text-muted-foreground">Get notified about login attempts and password changes.</p>
                                            </div>
                                            <div className="flex items-center h-6">
                                                <Switch
                                                    checked={notifPreferences.security}
                                                    onCheckedChange={() => handleNotifChange("security")}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                            <div>
                                                <h3 className="font-medium">Product Updates</h3>
                                                <p className="text-xs text-muted-foreground">Stay informed about course changes and new modules.</p>
                                            </div>
                                            <div className="flex items-center h-6">
                                                <Switch
                                                    checked={notifPreferences.updates}
                                                    onCheckedChange={() => handleNotifChange("updates")}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "Security" && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                            <div>
                                                <h3 className="font-medium">Two-Factor Authentication</h3>
                                                <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
                                            </div>
                                            <div className="flex items-center h-6">
                                                <Switch
                                                    checked={securitySettings.twoFactorEnabled}
                                                    onCheckedChange={() => handleSecurityChange("twoFactorEnabled")}
                                                />
                                            </div>
                                        </div>
                                        <div className="pt-4">
                                            <Button variant="outline" className="w-full">Change Password</Button>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "Billing" && (
                                    <div className="space-y-4">
                                        <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                                            <div className="flex justify-between items-center mb-2">
                                                <h3 className="font-bold text-lg">Current Plan: {user.billing.plan}</h3>
                                                <Badge>{user.billing.status}</Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground">Your plan renews on {user.billing.nextBillingDate ? new Date(user.billing.nextBillingDate).toLocaleDateString() : 'N/A'}.</p>
                                        </div>
                                        <Button className="w-full">Upgrade Plan</Button>
                                        <Button variant="ghost" className="w-full text-red-500 hover:text-red-400 hover:bg-red-500/10">Cancel Subscription</Button>
                                    </div>
                                )}

                                {message && (
                                    <div className={`text-sm p-3 rounded ${message.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                        {message.text}
                                    </div>
                                )}

                                {activeTab !== "Billing" && (
                                    <div className="pt-4 flex justify-end gap-3">
                                        <Button variant="ghost" onClick={() => router.back()}>Cancel</Button>
                                        <Button onClick={handleSubmit} disabled={isLoading}>
                                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Save Changes
                                        </Button>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
