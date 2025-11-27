"use client";

import Link from "next/link";
import { useAuth } from "./contexts/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "./components/ui/button";
import { HeroGeometric } from "./components/ui/shape-landing-hero";
import { Card, CardContent } from "./components/ui/card";
const Footer = () => (
  <footer className="relative mt-12 border-t border-slate-800/50 bg-slate-950/60 backdrop-blur">
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Recipe Sharing Platform. All rights reserved.
      </p>
    </div>
  </footer>
);

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();
  const enableAltHero = process.env.NEXT_PUBLIC_ENABLE_GEOMETRIC_HERO === 'true';

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Galaxy ambient overlay specific to homepage */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute top-20 right-10 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-32 left-20 h-[32rem] w-[32rem] rounded-full bg-amber-500/10 blur-[140px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>
      {enableAltHero && (
        <div className="mb-12">
          <HeroGeometric
            badge="RecipeShare"
            title1="Elevate Your"
            title2="Culinary Vision"
            description="Discover, cook, and share inspiring recipes enriched by a vibrant community."
          />
        </div>
      )}
      <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <motion.h1
            className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl drop-shadow-[0_0_30px_rgba(251,146,60,0.3)]"
            layout
          >
            Discover & Share Exquisite Recipes
          </motion.h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200/90">
            A premium home for passionate cooks. Craft stunning recipe cards, discuss techniques, and build your personal gourmet collection.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            {!user ? (
              <>
                <Link href="/auth/signup">
                  <Button size="lg" variant="primary" className="px-10">Start Creating</Button>
                </Link>
                <Link href="/auth/signin">
                  <Button size="lg" variant="outline" className="px-10">Sign In</Button>
                </Link>
              </>
            ) : (
              <>
                <Button size="lg" variant="primary" className="px-10" onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
                <Button size="lg" variant="outline" className="px-10" onClick={() => router.push('/dashboard/new-recipe')}>Create a Recipe</Button>
              </>
            )}
          </div>
        </motion.section>

        {/* Feature tease cards */}
        <motion.div
          className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {[
            { title: 'Craft Beautiful Recipes', desc: 'Rich formatting, tags, time, difficulty & more.' },
            { title: 'Engage & Discuss', desc: 'Comments & favorites help your best dishes shine.' },
            { title: 'Search & Discover', desc: 'Powerful filtering across tags, difficulty & category.' },
          ].map((f) => (
            <motion.div key={f.title} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <Card className="group h-full bg-slate-900/40 backdrop-blur-xl border-slate-700/50 transition hover:bg-slate-800/50 hover:border-orange-500/30">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-orange-100 group-hover:text-orange-400 transition-colors">{f.title}</h3>
                  <p className="mt-2 text-sm text-gray-300/80 leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
