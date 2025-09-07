// app/page.tsx atau pages/index.tsx (tergantung struktur Next.js kamu)

import BackgroundText from "../../components/sections/backgroundText";
import Header from "../../components/sections/header";
import Hero from "../../components/sections/hero";
import About from "../../components/sections/about";
import Work from "../../components/sections/work";
import { Cursor, CursorFollow, CursorProvider } from "../../components/cursor";
import { ScrollProgress } from "../components/animate-ui/components/scroll-progress";


export default function Index() {
  return (
    <div className="min-h-screen bg-[#111019] text-white relative">
      {/* Background Texts */}
      <ScrollProgress />
      <BackgroundText text="About" top="800px" left="50%" />
      <BackgroundText text="Work" top="1620px" left="70%" />

      {/* Sections */}
      <Header />
      <Hero />
      <About />
      <Work/>

      
    </div>
  );
}
