"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Navbar from "../_components/Navbar";
import Tasks from "../_components/Tasks";
import MoodTracker from "../_components/MoodTracker";

export default function DashboardPage() {
    const { data: session, status } = useSession();

    if (status === "loading") return <p>Loading...</p>;
    if (!session) redirect("/login");

    return (
    <div className="min-h-screen bg-champagne-200 text-raspberry-900">
      <Navbar />
      <div className="p-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-2 mb-6">
          Welcome back, {session.user?.name}
        </p>

        {/* Sections */}
        <section className="mb-8">
            <Tasks />
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Mood Tracker</h2>
          <p>Select your mood for today and view history.</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">Notes</h2>
          <p>Create and delete simple notes tied to your account.</p>
        </section>
      </div>
    </div>
  );
}