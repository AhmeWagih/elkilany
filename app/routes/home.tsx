import Navbar from "components/Pages/Navbar";
import type { Route } from "./+types/home";
import AnimatedElement from "components/Animation/AnimatedElement";
import AnimatedOrangeBackground from "components/Animation/AnimatedOrangeBackground";
import Hero from "components/Pages/Hero";
import About from "components/Pages/About";
import SpaceLayout from "components/Animation/SpaceLayout";
import Brands from "components/Pages/Brands";
import Services from "components/Pages/Services";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Elkilany" }, { name: "description", content: "Elkilany" }];
}

export default function Home() {
  return (
    <div>
      <SpaceLayout>
        <div className="relative">
          <Hero />
          <div className="absolute inset-0 z-20 h-full w-full">
            <div className="absolute top-0 left-0 right-0 z-10 pointer-events-auto">
              <div className="h-2 w-full bg-[#FF462E]"></div>
              <Navbar />
            </div>
            <div className="absolute inset-0 z-30 pointer-events-none">
              <AnimatedOrangeBackground />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-20 bg-white">
          <About />
          <div className="relative w-full flex items-center justify-center">
            <hr className="w-full border-t-2 border-gray-200" />
            <span className="absolute inset-0 flex justify-center items-center pointer-events-none">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="10"
                  y1="4"
                  x2="10"
                  y2="16"
                  stroke="#777"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="4"
                  y1="10"
                  x2="16"
                  y2="10"
                  stroke="#777"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
          <Brands />
          <Services />
        </div>
      </SpaceLayout>
    </div>
  );
}
