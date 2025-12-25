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
        className="relative bg-white z-4 flex flex-col items-center justify-start gap-[10px] w-full min-h-0 pt-[100px] px-[40px] overflow-visible"
        id="about"
      >
        <hr className="w-full border-t-2 border-gray-200" />

        <div className="flex md:flex-row md:gap-80 gap-8 flex-col justify-between items-start w-full pt-8 h-[60vh]">
          <div className="flex flex-row items-center justify-start gap-2">
            <span className="bg-red-500 w-4 h-4 rounded"></span>
            <h3 className="text-2xl w-fill text-nowrap font-bold text-black leading-tight">
              Hey, Just An Intro
            </h3>
          </div>
          <div className="flex flex-col md:gap-20 gap-8 items-start justify-start">
            <h1
              className="text-4xl font-bold text-black"
              style={{ lineHeight: 1.5 }}
            >
              A digital designer based in los angeles, passionate about creating
              immersive visual experiences. From crafting realistic renderings
              to dynamic animations and interactions.®
            </h1>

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
        <div className="flex flex-row items-center my-20 justify-center gap-4 w-full max-w-1800px h-min-content p-0 relative overflow-hidden">
          {AboutImages.map((img: AboutImageInterface, index: number) => (
            <div key={index} className={img.className}>
              <div className="w-full h-full">
                <div className="w-full h-full">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <hr className="w-full border-t-2 border-gray-200 my-4" />
      </section>
    </SpaceLayout>
  );
}
