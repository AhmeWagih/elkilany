import SplashCursor from "components/Animation/SplashCursor";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      style={{
        willChange: "transform",
        opacity: 1,
        transform: "none",
        height: "100vh",
        position: "relative",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <SplashCursor containerRef={heroRef} />
      <motion.div
        initial={{ opacity: 0, scale: 1.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          willChange: "transform",
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <img
          src="/images/hero2.jpeg"
          alt="elkilany"
          width={1799}
          height={1139}
          sizes="(min-width: 1440px) max(100vw, 1px), (min-width: 1200px) and (max-width: 1439.98px) max(100vw, 1px), (max-width: 809.98px) max(100vw, 1px), (min-width: 810px) and (max-width: 1199.98px) max(100vw, 1px)"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectPosition: "center",
            objectFit: "cover",
          }}
        />
      </motion.div>
      <div className="lg:relative flex flex-col gap-8">
        <div className="flex flex-col fixed left-5 lg:-bottom-3 bottom-0 pb-10 lg:pb-0">
          <h4 className="text-4xl">©2026</h4>
          <h1 className="text-[#f9f9f9] text-6xl md:text-8xl lg:text-[180px] font-bold tracking-tight">
            ELKILANY
            <span className="text-[#f9452c]">*</span>
          </h1>
          <div className="lg:hidden block">
            <p className="text-xl md:text-2xl">
              Hi, I am Clive® I'm a digital
              <br />
              designer and highly talented 3D
              <br />
              renderer with over a decade of
              <br />
              experience in the field.
            </p>
          </div>
        </div>
      </div>
      <div className="hidden lg:relative lg:block">
        <div className="fixed bottom-1/4 right-2">
          <p className="text-3xl">
            <span style={{ whiteSpace: "pre" }}>{"                   "}</span>
            Hi, I am Clive® I'm a digital
            <br />
            <span style={{ whiteSpace: "pre" }}>{"        "}</span>
            designer and highly talented 3D
            <br />
            <span style={{ whiteSpace: "pre" }}>{"     "}</span>
            renderer with over a decade of
            <br />
            experience in the field.
          </p>
        </div>
      </div>
    </section>
  );
}
