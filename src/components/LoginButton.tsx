"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function LoginButton() {
  const { data: session } = useSession();

  if (session) {
    return (
      <button onClick={() => signOut()} className="text-red-500">
        Logout ({session.user?.name})
      </button>
    );
  }
  return (
    <button onClick={() => signIn("github")} className="bg-black text-white px-4 py-2 rounded">
      Admin Login
    </button>
  );
}