import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { authOptions } from "@/lib/auth";

export async function PUT(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { name, email, bio, notifications, security } = await req.json();

        await dbConnect();

        // Check if email is taken by another user (if email helps to be changed)
        if (email) {
            const existingUser = await User.findOne({ email, _id: { $ne: session.user.id } });
            if (existingUser) {
                return NextResponse.json({ error: "Email already in use" }, { status: 400 });
            }
        }

        const updatedUser = await User.findByIdAndUpdate(
            session.user.id,
            { name, email, bio, notifications, security },
            { new: true, runValidators: true }
        ).select("-password");

        return NextResponse.json({
            user: updatedUser,
            message: "Profile updated successfully"
        });

    } catch (error) {
        console.error("Profile update error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
