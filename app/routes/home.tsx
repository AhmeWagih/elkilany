import Navbar from "components/Pages/Navbar";
import type { Route } from "./+types/home";
import AnimatedElement from "components/Animation/AnimatedElement";
import AnimatedOrangeBackground from "components/Animation/AnimatedOrangeBackground";
import Hero from "components/Pages/Hero";
import About from "components/Pages/About";
import SpaceLayout from "components/Animation/SpaceLayout";
import Brands from "components/Pages/Brands";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Elkilany" }, { name: "description", content: "Elkilany" }];
}

export default function Home() {
  return (
    <main>
      <div id="main">
        <div>
          <div
            data-framer-root
            className="framer-1LFm6 framer-HRyUm framer-7N8nv framer-egofE framer-3G9Hd framer-mwMoq framer-VC1v6 framer-YChPM framer-xn4b9 framer-ukWGR framer-FMd0R framer-Te4i1 framer-PbO6T framer-6WsSh framer-72rtr7"
            data-framer-cursor="11ey75h"
            style={{ minHeight: "100vh", width: "auto" }}
          >
            <div className="h-2" data-framer-name="Top" id="top"></div>
            <AnimatedElement
              immediate={true}
              appearId="navbar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="framer-xxmqpg-container"
            >
              <Navbar />
            </AnimatedElement>
            <AnimatedOrangeBackground />
            <Hero />
            <About />
            <Brands />
          </div>
        </div>
      </div>
    </main>
  );
}
