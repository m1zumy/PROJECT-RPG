import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/Home/Hero";
import { Campanha } from "@/components/Home/Campanha";
import { Personagens } from "@/components/Home/Cacadores";
import { HowToPlay } from "@/components/Home/how-to-play";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Campanha />
      <Personagens />
      <HowToPlay />
    </div>
  );
}
