import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { authOptions } from "@/lib/auth";
import SettingsClient from "@/components/dashboard/SettingsClient";

export default async function SettingsPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    await dbConnect();
    const user = await User.findById(session.user.id).lean();

    if (!user) {
        redirect("/login");
    }

    const serializedUser = {
        name: user.name,
        email: user.email,
        bio: user.bio || "",
        image: user.image || "",
        notifications: user.notifications || { marketing: false, security: true, updates: true },
        security: user.security || { twoFactorEnabled: false },
        billing: {
            plan: user.billing?.plan || "Free",
            status: user.billing?.status || "Active",
            nextBillingDate: user.billing?.nextBillingDate ? user.billing.nextBillingDate.toString() : null
        }
    };

    return <SettingsClient user={serializedUser} />;
}
