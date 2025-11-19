"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function DashboardPage() {
    const { data: session, status } = useSession();

    if (status === "loading") return <p>Loading...</p>;
    if (!session) redirect("/login");

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-champagne-50">Dashboard</h1>
            <p className="text-champagne-200 mt-2">Welcome back, {session.user?.name}</p>
        </div>
    );
}