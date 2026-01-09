"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import NavBar from "./components/NavBar";
import SkillIcon from "./components/SkillIcon";

export default function Home() {
  const router = useRouter();
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            // when hero leaves viewport, go to projects page
            router.push('/projects');
          }
        });
      },
      { threshold: 0.1 }
    );
    obs.observe(heroRef.current);
    return () => obs.disconnect();
  }, [router]);

  const skills = [
    { name: 'JavaScript', src: 'js.png' },
    { name: 'React', src: 'react.png' },
    { name: 'Next.js', src: 'next.png' },
    { name: 'Node.js', src: 'node.png' },
    { name: 'Express', src: 'express.png' },
    { name: 'MongoDB', src: 'MongoDB.png' },
    { name: 'TailwindCSS', src: 'tailwind.png' },
    { name: 'TypeScript', src: 'typescript.png' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      

      <main>
        <section ref={heroRef} className="min-h-screen flex items-center">
          <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row items-center gap-8">
              <div className="w-40 h-40 relative rounded-full overflow-hidden shadow-lg">
              <Image
                src="/profile.jpg"
                alt="Amir Said"
                loading="eager"
                className="object-cover"
                height={500}
                width={500}
              />
            </div>

            <div>
              <h1 className="text-4xl font-bold mb-2">Hi, I am Amir Said</h1>
              <p className="text-lg text-gray-700 mb-4">A full stack developer</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                {skills.map((s) => (
                  <div key={s.name} className="flex items-center justify-center p-2 bg-white rounded">
                    <SkillIcon src={s.src} alt={s.name} size={50} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
