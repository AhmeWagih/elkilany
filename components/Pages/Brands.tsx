import InfiniteLoop from "components/Animation/InfiniteLoop";
import { animate, useMotionValue, motion } from "framer-motion";
import { useEffect, useState } from "react";
import useMeasure from "react-use-measure";

const brands = Array.from({ length: 7 }, (_, idx) => ({
  img: `https://picsum.photos/600/400?${idx + 2}`,
}));

const fast = 20;
const slow = 50;

const Brands = () => {
  let [ref, { width }] = useMeasure();
  const xTranslation = useMotionValue(0);
  const [duration, setDuration] = useState(fast);
  const [isFinish, setIsFinish] = useState(false);
  const [rerender, setRerender] = useState(false);

  useEffect(() => {
    if (!width) return;

    let controls;
    // Calculate the width of one set of brands (half the total width)
    // Each item is 200px (min-w-[200px]) + 16px gap (gap-4)
    // For seamless loop, we need to move by exactly half the total width
    const finalPosition = -width / 2;

    if (isFinish) {
      controls = animate(xTranslation, [xTranslation.get(), finalPosition], {
        ease: "linear",
        duration: duration * (1 - xTranslation.get() / finalPosition),
        onComplete: () => {
          setIsFinish(false);
          setRerender(!rerender);
        },
      });
    } else {
      controls = animate(xTranslation, [0, finalPosition], {
        ease: "linear",
        duration: duration,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0,
      });
    }

    return () => controls.stop();
  }, [xTranslation, width, duration, rerender]);

  return (
    <div className="relative bg-white z-4 flex flex-col items-center justify-start gap-[10px] w-full py-[50px]">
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
      <div className="w-full overflow-hidden my-20">
        <motion.div
          className="flex left-0 gap-4"
          ref={ref}
          style={{ x: xTranslation, width: "max-content" }}
          onHoverStart={() => {
            setIsFinish(true);
            setDuration(slow);
          }}
          onHoverEnd={() => {
            setIsFinish(true);
            setDuration(fast);
          }}
        >
          {[...brands, ...brands].map((item, idx) => (
            <InfiniteLoop key={idx} img={item.img} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Brands;
