"use client";

import React from "react";

const videos = [
  {
    title: "Futuristic UI Design",
    channel: "StudioPley",
    views: "1.2M views",
    time: "2 days ago",
    img: "https://i.imgur.com/MvM1aK4.png",
  },
  {
    title: "Next.js 16 Crash Course",
    channel: "StudioPley",
    views: "980K views",
    time: "1 week ago",
    img: "https://i.imgur.com/8V5mD7y.png",
  },
  {
    title: "Tailwind CSS Layout",
    channel: "StudioPley",
    views: "500K views",
    time: "3 days ago",
    img: "https://i.imgur.com/Vx6J9kP.png",
  },
  {
    title: "React Animation Tricks",
    channel: "StudioPley",
    views: "760K views",
    time: "5 days ago",
    img: "https://i.imgur.com/3a8zX5g.png",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-black via-gray-900 to-blue-900 text-white">
      {/* Top Bar */}
      <header className="flex justify-between items-center px-6 py-5 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center">
            <span className="font-bold">▶</span>
          </div>
          <h1 className="text-xl font-bold">TubeWave</h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition">
            Sign in
          </button>
          <button className="px-4 py-2 rounded-full border border-white hover:bg-white hover:text-black transition">
            Explore
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-extrabold mb-4">
              Watch <span className="text-pink-500">Awesome</span> Videos
            </h2>
            <p className="text-gray-300 text-lg mb-6">
              Explore trending videos, creative content, and futuristic designs.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-pink-600 rounded-full font-bold hover:bg-pink-700 transition">
                Start Watching
              </button>
              <button className="px-6 py-3 border border-white rounded-full font-bold hover:bg-white hover:text-black transition">
                Trending
              </button>
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-6 shadow-lg">
            <img
              src="https://i.imgur.com/MvM1aK4.png"
              alt="Hero"
              className="rounded-xl w-full"
            />
            <div className="mt-4">
              <h3 className="font-bold text-lg">Featured Video</h3>
              <p className="text-gray-300">Futuristic UI Design • 1.2M views</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Trending Videos</h2>
          <span className="text-gray-400">Updated 5 mins ago</span>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div key={video.title} className="bg-white/10 rounded-xl overflow-hidden shadow-lg">
              <img src={video.img} alt={video.title} className="w-full" />
              <div className="p-4">
                <h3 className="font-bold">{video.title}</h3>
                <p className="text-gray-300 text-sm">
                  {video.channel} • {video.views} • {video.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 py-8 border-t border-gray-700">
        © 2026 TubeWave. Built with Next.js
      </footer>
    </main>
  );
}
