"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
type Wallpaper = {
  id: number;
  title: string;
  image: string;
  category: string;
  resolution?: string;
};

export default function Home() {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
  fetchWallpapers();
  checkUser();
}, []);

const checkUser = async () => {
  const { data } = await supabase.auth.getUser();

  if (data.user) {
    setUserEmail(data.user.email ?? null);
    setUserId(data.user.id);
    fetchFavorites(data.user.id);
  }
};

const signOut = async () => {
  await supabase.auth.signOut();
  setUserEmail(null);
  setUserId(null);
  window.location.href = "/";
};

const fetchFavorites = async (uid: string) => {
  const { data, error } = await supabase
    .from("favorites")
    .select("wallpaper_id")
    .eq("user_id", uid);

  if (!error && data) {
    setFavorites(data.map((fav) => fav.wallpaper_id));
  }
};
  const fetchWallpapers = async () => {
    const { data, error } = await supabase
      .from("wallpapers")
      .select("*");

    if (error) {
      console.log(error);
    } else {
      setWallpapers(data);
    }
  };
const downloadImage = async (url: string, title: string) => {
  const response = await fetch(url);
  const blob = await response.blob();

  const blobUrl = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = `${title}.jpg`;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  window.URL.revokeObjectURL(blobUrl);
};
const toggleFavorite = async (id: number) => {
  if (!userId) {
    alert("Please sign in first.");
    return;
  }

  if (favorites.includes(id)) {
    await supabase
      .from("favorites")
      .delete()
      .eq("user_id", userId)
      .eq("wallpaper_id", id);

    setFavorites(favorites.filter((favId) => favId !== id));
  } else {
    await supabase.from("favorites").insert({
      user_id: userId,
      wallpaper_id: id,
    });

    setFavorites([...favorites, id]);
  }
};
  const filteredWallpapers = wallpapers.filter((wallpaper) => {
  const matchesCategory =
  selectedCategory === "All"
    ? true
    : selectedCategory === "Favorites"
    ? favorites.includes(wallpaper.id)
    : wallpaper.category === selectedCategory;

  const matchesSearch =
    wallpaper.title.toLowerCase().includes(search.toLowerCase());

  return matchesCategory && matchesSearch;
});

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-4 md:px-10 py-10 md:py-16">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-500/20 blur-[180px] rounded-full pointer-events-none" />
      <nav className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
  <a href="/" className="text-2xl font-bold">
    Wallora
  </a>

  <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
    <a href="/" className="text-zinc-300 hover:text-white">
      Home
    </a>

    <button
      onClick={() => setSelectedCategory("Favorites")}
      className="text-zinc-300 hover:text-white"
    >
      Favorites
    </button>

    {userEmail ? (
      <>
        <span className="text-zinc-500">
          {userEmail}
        </span>

        <button
          onClick={signOut}
          className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-zinc-200 transition"
        >
          Logout
        </button>
      </>
    ) : (
      <>
        <a href="/login" className="text-zinc-300 hover:text-white">
          Sign In
        </a>

        <a
          href="/signup"
          className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-zinc-200 transition"
        >
          Sign Up
        </a>
      </>
    )}
  </div>
</nav>
      <h1 className="text-5xl md:text-8xl font-black tracking-tight text-center mb-6 bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent">
  Wallora
</h1>
      <p className="text-zinc-400 text-lg text-center mb-14 max-w-2xl mx-auto">
  Curated futuristic wallpapers crafted for premium digital aesthetics.
</p>
<section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
  <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
    <p className="text-purple-300 text-sm mb-2">Premium Pack</p>
    <h2 className="text-2xl font-bold mb-2">Midnight Future</h2>
    <p className="text-zinc-400 text-sm">
      Dark cinematic wallpapers for futuristic setups.
    </p>
  </div>

  <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
    <p className="text-purple-300 text-sm mb-2">Curated Collection</p>
    <h2 className="text-2xl font-bold mb-2">Neon Dreams</h2>
    <p className="text-zinc-400 text-sm">
      Cyberpunk, glow, city lights and digital atmosphere.
    </p>
  </div>

  <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
    <p className="text-purple-300 text-sm mb-2">Exclusive</p>
    <h2 className="text-2xl font-bold mb-2">Soft Universe</h2>
    <p className="text-zinc-400 text-sm">
      Space-inspired visuals with calm premium aesthetics.
    </p>
  </div>
</section>
<div className="flex justify-center mb-8">
  <input
    type="text"
    placeholder="Search wallpapers..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-zinc-900 border border-zinc-700 text-white px-5 py-3 rounded-2xl w-full max-w-md outline-none focus:border-white transition"
  />
</div>
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {[
  "All",
  "Favorites",
  "Nature",
  "Dark",
  "Cyberpunk",
  "Futuristic",
  "Minimal",
  "Anime",
  "Cars",
  "Space",
  "Gaming",
].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-2xl font-medium transition duration-300 ${
  selectedCategory === category
    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/30"
    : "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
}`}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
        {filteredWallpapers.map((wallpaper) => (
          <div
            key={wallpaper.id}
            className="group bg-white/5 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 hover:border-purple-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]"
          >
            <img
  src={wallpaper.image}
  alt={wallpaper.title}
  className="w-full h-72 object-cover cursor-pointer transition duration-700 group-hover:scale-110"
  onClick={() => setSelectedImage(wallpaper.image)}
/>

            <div className="p-5">
              <h2 className="text-2xl font-semibold mb-2">
                {wallpaper.title}
              </h2>
<button
  onClick={() => toggleFavorite(wallpaper.id)}
  className="text-2xl mb-4"
>
  {favorites.includes(wallpaper.id) ? "❤️" : "🤍"}
</button>
              <p className="text-zinc-400 mb-4">
                {wallpaper.resolution}
              </p>

              <button
  onClick={() => downloadImage(wallpaper.image, wallpaper.title)}
  className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-5 py-2 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/20"
>
  Download
</button>
            </div>
          </div>
        ))}
      </section>
 {selectedImage && (
  <div
    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
    onClick={() => setSelectedImage(null)}
  >
    <img
      src={selectedImage}
      className="max-w-[90%] max-h-[90%] rounded-2xl shadow-2xl"
    />
  </div>
)}     
    </main>
  );
}