"use client";

import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="w-full bg-white/90 sticky top-0 z-50 border-b">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold">Amir Said</div>
          <div className="text-xs text-gray-500">Full Stack Developer</div>
        </div>

        <div className="flex gap-6 items-center">
          <Link href="/" className="text-sm hover:underline">Home</Link>
          <Link href="/projects" className="text-sm hover:underline">Projects</Link>
          <Link href="/contact" className="text-sm hover:underline">Contact Me</Link>
        </div>
      </div>
    </nav>
  );
}
