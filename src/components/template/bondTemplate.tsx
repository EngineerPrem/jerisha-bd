import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Box,
  Typography,
  IconButton,
} from "@mui/material";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const memories = [
  {
    text: "Some meetings look ordinary… until they become unforgettable.",
    desktopImage: "/M1.jpg",
    mobileImage: "/M11.jpg",
    glow: "#a855f7",
  },

  {
    text: "Without realizing it, you slowly became part of my everyday happiness.",
    desktopImage: "/M2.png",
    mobileImage: "/M12.jpg",
    glow: "#ec4899",
  },

  {
    text: "We turned simple moments into stories worth remembering forever.",
    desktopImage: "/M3.png",
    mobileImage: "/M13.jpg",
    glow: "#3b82f6",
  },

  {
    text: "Some people don't just stay in life… they stay in the heart.",
    desktopImage: "/M4.png",
    mobileImage: "/M14.png",
    glow: "#fbbf24",
  },

  {
    text: "And somehow… all these moments brought us here today.",
    desktopImage: "/M5.jpg",
    mobileImage: "/M15.png",
    glow: "#f97316",
  },

  {
    text: "Some moments fade away… but you never did.",
    desktopImage: "/M6.png",
    mobileImage: "/M16.jpg",
    glow: "#06b6d4",
  },

  {
    text: "No matter how much time passes… these memories still feel alive.",
    desktopImage: "/M7.png",
    mobileImage: "/M17.jpg",
    glow: "#8b5cf6",
  },

  {
    text: "You became one of the most beautiful parts of my journey.",
    desktopImage: "/M8.png",
    mobileImage: "/M18.jpg",
    glow: "#ec4899",
  },

  {
    text: "And maybe… some people are meant to stay forever in our hearts.",
    desktopImage: "/M9.png",
    mobileImage: "/M19.jpg",
    glow: "#f97316",
  },
];

export const MemoriesTemplate = () => {
  const navigate = useNavigate();
  const [entered, setEntered] =
    useState(false);

  const [showEnding, setShowEnding] =
    useState(false);

  const [current, setCurrent] =
    useState(0);

  const [direction, setDirection] =
    useState(1);

  const [isMobile, setIsMobile] =
    useState(window.innerWidth < 768);

  // RESPONSIVE
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(
        window.innerWidth < 768
      );
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  // PARTICLES
  const [particles] = useState(() =>
    Array.from(
      { length: 40 },
      (_, i) => ({
        id: i,
        left:
          ((i * 17) % 100) + 1,
        top:
          ((i * 13) % 100) + 1,
        duration: 8 + (i % 8),
        delay:
          (i % 5) * 0.5,
      })
    )
  );

  // AUDIO
  const audioRef =
    useRef<HTMLAudioElement | null>(
      null
    );

  useEffect(() => {
    const audio = new Audio(
      "/Nalla Nanban.mp3"
    );

    audio.loop = true;
    audio.volume = 0.5;

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // ENTER FUNCTION
  const handleEnter = async () => {
    try {
      await audioRef.current?.play();
    } catch (error) {
      console.log(error);
    }

    setEntered(true);
  };

  // NEXT SLIDE
  const nextSlide = () => {
    setDirection(1);

    // LAST SLIDE FINISHED
    if (
      current ===
      memories.length - 1
    ) {
      setShowEnding(true);
      return;
    }

    setCurrent((prev) => prev + 1);
  };

  // PREVIOUS
  const prevSlide = () => {
    setDirection(-1);

    setCurrent((prev) =>
      prev === 0
        ? memories.length - 1
        : prev - 1
    );
  };

  // AUTO SLIDE
  useEffect(() => {
  if (
    !entered ||
    showEnding
  )
    return;

  const interval =
    setInterval(() => {
      setDirection(1);

      setCurrent((prev) => {
        // LAST SLIDE
        if (
          prev ===
          memories.length - 1
        ) {
          setShowEnding(true);
          return prev;
        }

        return prev + 1;
      });
    }, 8000);

  return () =>
    clearInterval(interval);
}, [
  entered,
  showEnding,
]);

  // ENTER SCREEN
  if (!entered) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100dvh",
          position: "relative",
          overflow: "hidden",
          backgroundImage:
            "url('/M1.jpg')",
          backgroundSize: "cover",
          backgroundPosition:
            "center",
        }}
      >
        {/* OVERLAY */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "rgba(0,0,0,0.65)",
            zIndex: 1,
          }}
        />

        {/* CONTENT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent:
              "center",
            flexDirection:
              "column",
            gap: 4,
            textAlign:
              "center",
            px: 3,
          }}
        >
          <motion.div
            animate={{
              scale: [
                1,
                1.04,
                1,
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontSize: {
                  xs: "2.5rem",
                  md: "5rem",
                },
                fontWeight: 700,
                fontFamily:
                  "'Playfair Display', serif",

                textShadow:
                  "0 0 40px rgba(255,255,255,0.5)",
              }}
            >
              Our Memories ✨
            </Typography>
          </motion.div>

          <Typography
            sx={{
              color:
                "rgba(255,255,255,0.75)",
              maxWidth: "700px",
              fontSize: {
                xs: "1rem",
                md: "1.2rem",
              },
              lineHeight: 1.8,
            }}
          >
            Every picture holds
            a story…
            every moment holds
            a feeling.
          </Typography>

          <motion.button
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={handleEnter}
            style={{
              padding:
                "16px 40px",
              borderRadius:
                "999px",
              border:
                "1px solid rgba(255,255,255,0.2)",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 600,
              background:
                "rgba(255,255,255,0.12)",
              color: "white",
              backdropFilter:
                "blur(15px)",
              boxShadow:
                "0 0 40px rgba(255,255,255,0.15)",
            }}
          >
            Enter The Memories 🎵
          </motion.button>
        </Box>
      </Box>
    );
  }

  // FINAL ENDING PAGE
  if (showEnding) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100dvh",
          position: "relative",
          overflow: "hidden",
          backgroundImage:
            "url('/M9.png')",
          backgroundSize: "cover",
          backgroundPosition:
            "center",
          display: "flex",
          alignItems: "center",
          justifyContent:
            "center",
        }}
      >
        {/* DARK OVERLAY */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "rgba(0,0,0,0.7)",
          }}
        />

        {/* GLOW */}
        <motion.div
          animate={{
            opacity: [
              0.3,
              0.7,
              0.3,
            ],
            scale: [
              1,
              1.1,
              1,
            ],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            width: "900px",
            height: "900px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)",
            filter:
              "blur(100px)",
          }}
        />

        {/* TEXT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            textAlign:
              "center",
            px: 3,
            maxWidth: "1000px",
          }}
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 2,
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontFamily:
                  "'Playfair Display', serif",
                fontWeight: 700,
                lineHeight: 1.4,

                fontSize: {
                  xs: "2rem",
                  sm: "3rem",
                  md: "4.5rem",
                },

                textShadow:
                  "0 0 40px rgba(255,255,255,0.3)",
              }}
            >
              Some memories end…
              <br />
              but some people
              become part of us
              forever.
            </Typography>

            <Typography
              sx={{
                mt: 5,
                color:
                  "rgba(255,255,255,0.8)",
                fontSize: {
                  xs: "1rem",
                  md: "1.3rem",
                },
                lineHeight: 2,
              }}
            >
              Thank you for being
              one of the most
              beautiful chapters
              of my life.
            </Typography>

            <motion.div
  animate={{
    opacity: [
      0.5,
      1,
      0.5,
    ],
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
  }}
>
  <Typography
    sx={{
      mt: 6,
      color:
        "#c084fc",
      fontSize: {
        xs: "1.2rem",
        md: "1.5rem",
      },
      letterSpacing:
        "0.3em",
    }}
  >
    ✨ THE END ✨
  </Typography>
</motion.div>

{/* LET'S YOUR TURN BUTTON */}
<motion.button
  whileHover={{
    scale: 1.08,
  }}
  whileTap={{
    scale: 0.95,
  }}
  style={{
    marginTop: "40px",
    padding:
      "16px 42px",
    borderRadius:
      "999px",
    border:
      "1px solid rgba(255,255,255,0.2)",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    background:
      "rgba(255,255,255,0.12)",
    color: "white",
    backdropFilter:
      "blur(15px)",
    boxShadow:
      "0 0 40px rgba(255,255,255,0.15)",
  }}
   onClick={() => navigate("/questions")}
>
  Let's Your Turn ✨
</motion.button>
          </motion.div>
        </Box>
      </Box>
    );
  }

  // MAIN SLIDER
  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
        position: "relative",
        background: "#000",
      }}
    >
      {/* PARTICLES */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          zIndex: 1,
          pointerEvents:
            "none",
        }}
      >
        {particles.map(
          (particle) => (
            <motion.div
              key={particle.id}
              animate={{
                y: [
                  0,
                  -100,
                  0,
                ],
                opacity: [
                  0,
                  1,
                  0,
                ],
              }}
              transition={{
                duration:
                  particle.duration,
                repeat:
                  Infinity,
                delay:
                  particle.delay,
              }}
              style={{
                position:
                  "absolute",
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: "3px",
                height: "3px",
                borderRadius:
                  "50%",
                background:
                  "white",
                boxShadow:
                  "0 0 10px white",
              }}
            />
          )
        )}
      </Box>

      {/* SLIDES */}
      <AnimatePresence
        mode="wait"
        custom={direction}
      >
        <motion.div
          key={current}
          initial={{
            opacity: 0,
            scale: 1.1,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
          }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        >
          {/* IMAGE */}
          <motion.div
            animate={{
              scale:
                isMobile
                  ? [1, 1.03]
                  : [1, 1.05],
            }}
            transition={{
              duration: 18,
              ease: "linear",
              repeat:
                Infinity,
              repeatType:
                "mirror",
            }}
            style={{
              width: "100%",
              height: "100%",
              position:
                "absolute",
              inset: 0,

              backgroundImage: `url(${
                isMobile
                  ? memories[
                      current
                    ]
                      .mobileImage
                  : memories[
                      current
                    ]
                      .desktopImage
              })`,

              backgroundSize:
                "cover",

              backgroundRepeat:
                "no-repeat",

              backgroundPosition:
                isMobile
                  ? "center center"
                  : "center top",

              willChange:
                "transform",
            }}
          />

          {/* OVERLAY */}
          <Box
            sx={{
              position:
                "absolute",
              inset: 0,

              background: `
                linear-gradient(
                  to bottom,
                  rgba(0,0,0,0.2),
                  rgba(0,0,0,0.5),
                  rgba(0,0,0,0.85)
                )
              `,

              zIndex: 2,
            }}
          />

          {/* GLOW */}
          <motion.div
            animate={{
              opacity: [
                0.3,
                0.6,
                0.3,
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            style={{
              position:
                "absolute",

              bottom: "-20%",
              left: "50%",

              transform:
                "translateX(-50%)",

              width: "900px",
              height: "900px",

              borderRadius:
                "50%",

              background: `radial-gradient(circle, ${memories[current].glow}55 0%, transparent 70%)`,

              filter:
                "blur(100px)",

              zIndex: 2,
            }}
          />

          {/* TEXT */}
          <Box
            sx={{
              position:
                "absolute",

              bottom: {
                xs: "14%",
                sm: "15%",
                md: "12%",
              },

              left: 0,
              right: 0,

              zIndex: 5,

              px: {
                xs: 3,
                sm: 6,
                md: 10,
              },

              display: "flex",

              justifyContent:
                "center",
            }}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 50,
                filter:
                  "blur(10px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter:
                  "blur(0px)",
              }}
              transition={{
                delay: 0.4,
                duration: 1.2,
              }}
              style={{
                maxWidth:
                  "1000px",
                textAlign:
                  "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily:
                    "'Playfair Display', serif",

                  fontWeight: 600,

                  background:
                    "linear-gradient(90deg, #ffffff, #c084fc, #ffffff)",

                  WebkitBackgroundClip:
                    "text",

                  WebkitTextFillColor:
                    "transparent",

                  lineHeight: 1.4,

                  letterSpacing:
                    "0.02em",

                  fontSize: {
                    xs: "1.5rem",
                    sm: "2.2rem",
                    md: "3.3rem",
                    lg: "4rem",
                  },

                  textShadow: `
                    0 0 20px ${memories[current].glow},
                    0 0 60px ${memories[current].glow},
                    0 5px 20px rgba(0,0,0,0.9)
                  `,
                }}
              >
                {
                  memories[current]
                    .text
                }
              </Typography>
            </motion.div>
          </Box>
        </motion.div>
      </AnimatePresence>

      {/* LEFT BUTTON */}
      <IconButton
        onClick={prevSlide}
        sx={{
          position: "absolute",

          left: {
            xs: 10,
            md: 20,
          },

          top: "50%",

          transform:
            "translateY(-50%)",

          zIndex: 10,

          width: {
            xs: 42,
            md: 55,
          },

          height: {
            xs: 42,
            md: 55,
          },

          color: "#fff",

          backdropFilter:
            "blur(10px)",

          background:
            "rgba(255,255,255,0.08)",

          border:
            "1px solid rgba(255,255,255,0.2)",

          "&:hover": {
            background:
              "rgba(255,255,255,0.15)",

            transform:
              "translateY(-50%) scale(1.08)",
          },
        }}
      >
        <ChevronLeft />
      </IconButton>

      {/* RIGHT BUTTON */}
      <IconButton
        onClick={nextSlide}
        sx={{
          position: "absolute",

          right: {
            xs: 10,
            md: 20,
          },

          top: "50%",

          transform:
            "translateY(-50%)",

          zIndex: 10,

          width: {
            xs: 42,
            md: 55,
          },

          height: {
            xs: 42,
            md: 55,
          },

          color: "#fff",

          backdropFilter:
            "blur(10px)",

          background:
            "rgba(255,255,255,0.08)",

          border:
            "1px solid rgba(255,255,255,0.2)",

          "&:hover": {
            background:
              "rgba(255,255,255,0.15)",

            transform:
              "translateY(-50%) scale(1.08)",
          },
        }}
      >
        <ChevronRight />
      </IconButton>

      {/* DOTS */}
      <Box
        sx={{
          position: "absolute",

          bottom: {
            xs: 25,
            md: 35,
          },

          left: "50%",

          transform:
            "translateX(-50%)",

          zIndex: 10,

          display: "flex",

          gap: 1,
        }}
      >
        {memories.map(
          (_, index) => (
            <motion.div
              key={index}
              onClick={() =>
                setCurrent(index)
              }
              whileHover={{
                scale: 1.2,
              }}
              style={{
                width:
                  current ===
                  index
                    ? 28
                    : 8,

                height: 8,

                borderRadius: 20,

                cursor:
                  "pointer",

                background:
                  current ===
                  index
                    ? memories[
                        current
                      ].glow
                    : "rgba(255,255,255,0.4)",

                boxShadow:
                  current ===
                  index
                    ? `0 0 20px ${memories[current].glow}`
                    : "none",

                transition:
                  "0.4s",
              }}
            />
          )
        )}
      </Box>

      {/* VIGNETTE */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,

          pointerEvents:
            "none",

          zIndex: 8,

          background:
            "radial-gradient(circle, transparent 40%, rgba(0,0,0,0.85) 100%)",
        }}
      />
    </Box>
  );
};
