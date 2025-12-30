import SpaceLayout from "components/Animation/SpaceLayout";
import type { AboutImageInterface } from "../../constants/index";
import { AboutImages } from "../../constants/index";
import { Link } from "react-router";
import AnimatedButton from "components/Animation/AnimatedButton";
import { div } from "framer-motion/client";

export default function About() {
  return (
    <SpaceLayout>
      <section
        className="relative bg-white z-4 flex flex-col items-center justify-start gap-[10px] w-full pt-[100px] px-[40px]"
        id="about"
      >
        <div className="relative w-full flex items-center justify-center">
          <hr className="w-full border-t border-gray-200" />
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

        <div className="flex lg:flex-row xl:gap-80 lg:gap-40 md:gap-20 gap-8 flex-col justify-between items-start w-full pt-8">
          <div className="flex flex-row items-center justify-start gap-2">
            <span className="bg-red-500 w-4 h-4 rounded"></span>
            <h3 className="text-2xl w-fill text-nowrap font-bold text-black leading-tight">
              Hey, Just An Intro
            </h3>
          </div>
          <div className="flex flex-col md:gap-10 gap-8 items-start justify-start">
            <h1
              className="text-4xl font-extrabold text-black w-full"
              style={{ lineHeight: 1.5 }}
            >
              <span style={{ whiteSpace: "pre" }}>             </span>
              A digital designer based in los angeles, passionate about creating
              immersive visual experiences. From crafting realistic renderings
              to dynamic animations and interactions.®
            </h1>

            <AnimatedButton bg="#eee" />

            <div className="flex md:flex-row gap-10 flex-col items-center w-full h-full">
              <div className="flex flex-col items-start justify-start gap-4">
                <hr className="w-[80%] border-t-2 border-gray-200" />
                <h5 className="text-2xl font-bold text-black leading-tight">
                  Bringing Ideas to Life
                </h5>
                <p className="text-lg text-gray-500 leading-relaxed">
                  I specialize in transforming concepts into captivating 3D
                  visuals. Whether it&apos;s product renderings, or immersive
                  environments, my portfolio is designed to tell a story.
                </p>
              </div>
              <div className="flex flex-col items-start justify-start gap-4">
                <hr className="w-[80%] border-t-2 border-gray-200" />
                <h5 className="text-2xl font-bold text-black leading-tight">
                  Bringing Ideas to Life
                </h5>
                <p className="text-lg text-gray-500 leading-relaxed">
                  I specialize in transforming concepts into captivating 3D
                  visuals. Whether it&apos;s product renderings, or immersive
                  environments, my portfolio is designed to tell a story.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full py-8">
          {AboutImages.map((img: AboutImageInterface, index: number) => (
            <figure
              key={index}
              className="flex flex-col items-center justify-center bg-gray-50 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <img
                src={img.src}
                alt={`About visual ${index + 1}`}
                width={img.width}
                height={img.height}
                loading="lazy"
                className="w-full h-60 object-cover object-center transition-transform duration-300 hover:scale-105"
                style={{ aspectRatio: `${img.width}/${img.height}` }}
              />
            </figure>
          ))}
        </div>

        
      </section>
    </SpaceLayout>
  );
}
