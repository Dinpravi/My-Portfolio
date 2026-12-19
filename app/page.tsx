import { AiJourney } from "@/components/sections/AiJourney";
import { Architecture } from "@/components/sections/Architecture";
import { CareerJourney } from "@/components/sections/CareerJourney";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <CareerJourney />
      <Skills />
      <Projects />
      <Architecture />
      <AiJourney />
      <Credentials />
      <Contact />
    </>
  );
}
