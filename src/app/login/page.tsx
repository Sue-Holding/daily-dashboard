"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function LoginPage() {
    const { data: session } = useSession();

    if (!session) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <p className="text-lg mb-4">You must log in</p>
                <button 
                    onClick={() => signIn("github")}
                    className="px-4 py-2 bg-black rounded hover:bg-gray-800"
                    >
                    Sign in with GitHib
                </button>
            </div>
        );
    }

    return <p>You're logged in</p>;
}