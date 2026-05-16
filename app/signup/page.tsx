"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const signUp = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          surname,
        },
      },
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Account created successfully.");
      window.location.href = "/login";
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white flex items-center justify-center px-6">
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-8 w-full max-w-md">

        <h1 className="text-4xl font-bold text-center mb-3">
          Create Account
        </h1>

        <p className="text-zinc-400 text-center mb-8">
          Join Wallora today.
        </p>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4 outline-none focus:border-white"
        />

        <input
          type="text"
          placeholder="Surname"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4 outline-none focus:border-white"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4 outline-none focus:border-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4 outline-none focus:border-white"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-6 outline-none focus:border-white"
        />

        <button
          onClick={signUp}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition"
        >
          Create Account
        </button>

      </div>
    </main>
  );
}