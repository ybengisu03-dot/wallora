"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [resolution, setResolution] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [wallpapers, setWallpapers] = useState<any[]>([]);

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const { data } = await supabase.auth.getUser();

    if (data.user?.email === "ybengisu03@gmail.com") {
      setIsAdmin(true);
      fetchWallpapers();
    }
  };

  const fetchWallpapers = async () => {
    const { data, error } = await supabase
      .from("wallpapers")
      .select("*");

    if (!error && data) {
      setWallpapers(data);
    }
  };

  const addWallpaper = async () => {
    let imageUrl = image;

    if (file) {
      const fileName = `${Date.now()}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from("wallpapers")
        .upload(fileName, file);

      if (uploadError) {
        alert(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("wallpapers")
        .getPublicUrl(fileName);

      imageUrl = data.publicUrl;
    }

    const { error } = await supabase.from("wallpapers").insert({
      title,
      image: imageUrl,
      category,
      resolution,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Wallpaper added successfully.");

      setTitle("");
      setImage("");
      setCategory("");
      setResolution("");
      setFile(null);

      fetchWallpapers();
    }
  };

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Access Denied
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-2xl">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Admin Panel
        </h1>

        <input
          type="text"
          placeholder="Wallpaper Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              setFile(e.target.files[0]);
            }
          }}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-4"
        />

        <input
          type="text"
          placeholder="Resolution"
          value={resolution}
          onChange={(e) => setResolution(e.target.value)}
          className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 mb-6"
        />

        <button
          onClick={addWallpaper}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition"
        >
          Upload Wallpaper
        </button>

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-6">
            Uploaded Wallpapers
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {wallpapers.map((wallpaper) => (
              <div
                key={wallpaper.id}
                className="bg-black border border-zinc-800 rounded-2xl p-4 flex items-center gap-4"
              >
                <img
                  src={wallpaper.image}
                  alt={wallpaper.title}
                  className="w-24 h-24 object-cover rounded-xl"
                />

                <div>
                  <h3 className="font-semibold">
                    {wallpaper.title}
                  </h3>

                  <p className="text-zinc-500 text-sm">
                    {wallpaper.category} • {wallpaper.resolution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}