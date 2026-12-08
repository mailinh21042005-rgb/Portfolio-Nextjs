import Hero from "@/components/Hero";
import Interests from '@/components/Interests';

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4">
      <Hero />
      <Interests />
    </main>
  );
}