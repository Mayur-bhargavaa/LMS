import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import Resource from "@/models/Resource";
import { authOptions } from "@/lib/auth";
import ResourcesClient from "@/components/dashboard/ResourcesClient";

async function getResources() {
    await dbConnect();
    const resources = await Resource.find({}).lean();
    return resources.map((r: any) => ({
        ...r,
        _id: r._id.toString(),
        createdAt: r.createdAt?.toString(),
        updatedAt: r.updatedAt?.toString()
    }));
}

export default async function ResourcesPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    // @ts-ignore
    const resources = await getResources();

    return (
        <ResourcesClient initialResources={resources} />
    );
}
