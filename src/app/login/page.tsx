"use client";

import { useSession, signIn} from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";


export default function LoginPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (session) {
            router.push("/dashboard");
        }
    }, [session, router]);

    if (status === "loading") {
        return <p>Loading...</p>
    }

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