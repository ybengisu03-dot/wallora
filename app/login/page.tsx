"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      window.location.href = "/";
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white flex items-center justify-center px-6">
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-3">
          Sign In
        </h1>

        <p className="text-zinc-400 text-center mb-8">
          Welcome back to Wallora.
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4 outline-none focus:border-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-6 outline-none focus:border-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={signIn}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition mb-4"
        >
          Sign In
        </button>

        <p className="text-zinc-400 text-center">
          Don&apos;t have an account?{" "}
          <a href="/signup" className="text-white underline">
            Sign Up
          </a>
        </p>
      </div>
    </main>
  );
}