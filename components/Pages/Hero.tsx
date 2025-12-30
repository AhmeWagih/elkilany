import AnimatedElement from "components/Animation/AnimatedElement";
import SplashCursor from "components/Animation/SplashCursor";
export default function Hero() {
  return (
    <section
      className="framer-esu0sc"
      data-framer-name="Hero"
      style={{ willChange: "transform", opacity: 1, transform: "none" }}
    >
      <SplashCursor />
      <div className="framer-9p6nbb" data-framer-name="Container">
        <div className="framer-1j8vmex" data-framer-name="Spacer"></div>

        <AnimatedElement
          appearId="xfgo7n"
          className="framer-xfgo7n"
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: "transform" }}
        >
          <div
            style={{
              position: "absolute",
              borderRadius: "inherit",
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            }}
            data-framer-background-image-wrapper="true"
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
                borderRadius: "inherit",
                objectPosition: "center",
                objectFit: "cover",
                zoom: "reset",
              }}
            />
          </div>
        </AnimatedElement>

        <div className="framer-osl0u8" data-framer-name="Overlay"></div>

        <div className="framer-fxyt9c" data-framer-name="Content">
          <div className="framer-1wf9duk" data-framer-name="Left">

            <AnimatedElement
              appearId="1e400hm"
              className="framer-1e400hm"
              data-framer-name="Year"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h4
                className="framer-text framer-styles-preset-123228s"
                data-styles-preset="GQvbIb58t"
              >
                ©2026
              </h4>
            </AnimatedElement>

            <div className="framer-14getd2" data-framer-name="Title">
              <div
                className="framer-xm3gyl"
                data-framer-name="Text"
                data-framer-component-type="RichTextContainer"
                style={{ transform: "none" }}
              >
                <h1
                  className="framer-text framer-styles-preset-r6c3nl"
                  data-styles-preset="YITOz2nt9"
                  style={
                    {
                      "--framer-text-color":
                        "var(--token-fe9d93ed-b3f8-4dd5-a542-7dee2ff95478, rgb(249, 249, 249))",
                    } as React.CSSProperties
                  }
                >
                  Elkilany
                  <span
                    style={
                      {
                        "--framer-text-color":
                          "var(--token-7ec95c0f-b04a-42ae-a158-91566b52197d, rgb(249, 69, 44))",
                      } as React.CSSProperties
                    }
                    className="framer-text"
                  >
                    *
                  </span>
                </h1>
              </div>
            </div>
          </div>

          <div className="framer-143w83i" data-framer-name="Right">
            <div className="framer-156jp4w" data-framer-name="Body">
              <div className="xl:block! hidden!">
                <AnimatedElement
                  appearId="1ye2l9j"
                  className="framer-1ye2l9j"
                  data-framer-name="Body Text"
                  data-framer-component-type="RichTextContainer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <p
                    className="framer-text framer-styles-preset-1ao0md"
                    data-styles-preset="k4SSJCkQ9"
                  >
                    <span style={{ whiteSpace: "pre" }}>                     </span>Hi, I am Clive® I&apos;m a digital
                    <br />
                    <span style={{ whiteSpace: "pre" }}>         </span>designer and highly talented 3D
                    <br />
                    <span style={{ whiteSpace: "pre" }}>     </span>renderer with over a decade of experience in the field.
                  </p>
                </AnimatedElement>
              </div>
              <div className="xl:hidden! block! ">
                <AnimatedElement
                  appearId="1ye2l9j"
                  className="framer-1ye2l9j"
                  data-framer-name="Body Text"
                  data-framer-component-type="RichTextContainer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <p
                    className="framer-text framer-styles-preset-1ao0md"
                    data-styles-preset="k4SSJCkQ9"
                  >
                    Hi, I am Clive® I&apos;m a <br className="framer-text" />
                    designer and highly talented 3D
                    <br className="framer-text" />
                    renderer with over a decade of experience in the field.
                  </p>
                </AnimatedElement>
              </div>
            </div>

            <AnimatedElement
              appearId="1dsd59n"
              className="framer-1dsd59n-container hidden-kgxcmu"
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{ willChange: "transform" }}
            >
              <div
                className="framer-BHJnP framer-1lciyqh framer-v-1lciyqh"
                data-framer-name="Primary"
              >
                <div
                  data-framer-component-type="SVG"
                  data-framer-name="Arrow Down"
                  className="framer-177u6pg"
                  aria-hidden="true"
                  style={{ imageRendering: "pixelated", flexShrink: 0 }}
                >
                  <div
                    className="svgContainer"
                    style={{
                      width: "100%",
                      height: "100%",
                      aspectRatio: "inherit",
                    }}
                  >
                    <svg style={{ width: "100%", height: "100%" }}>
                      <use href="#svg10004993011" />
                    </svg>
                  </div>
                </div>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </div>
    </section>
  );
}
