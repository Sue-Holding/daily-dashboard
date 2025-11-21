"use client"; 

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className= "bg-raspberry-900 text-2xl text-champagne-200 p-4 flex justify-between items-center">
      <div className="flex space-x-4">
        <Link href="/dashboard" className="hover:underline">
          Dashboard
        </Link>
        <Link href="/dashboard/tasks" className="hover:underline">
          Tasks
        </Link>
        <Link href="/dashboard/mood" className="hover:underline">
          Mood
        </Link>
        <Link href="/dashboard/notes" className="hover:underline">
          Notes
        </Link>
      </div>
      <div>
        {session && (
          <button
            onClick={() => signOut()}
            className="px-3 py-1 bg-red-600 rounded hover:bg-red-500"
          >
            Sign Out
          </button>
        )}
      </div>
    </nav>
  );
}
