import { useState, useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

/* =========================
   STATIC DATA (OUTSIDE COMPONENT)
========================= */
const messageLines = [
  "Happy Birthday to my Constant One ♡",
  "",
  "No more classrooms where we used to sit together.",
  "No more funny talks that made even boring days feel alive.",
  "No more birthday celebrations in college like it was our own little world.",
  "No more random calls just to say nothing and everything at the same time.",
  "No more gossip sessions… no more 'my torture' days that became memories.",
  "",
  "Everything we lived has now quietly turned into memories.",
  "",
  "You changed me without even realizing it.",
  "",
  "Thank you for being my constant in this chaotic world.",
  "",
  "And honestly… I miss you more than words can explain.",
  "",
  "No matter where life takes us, you’ll always remain my Constant One ♡",
];

const fullText = messageLines.join("\n");

/* =========================
   COMPONENT
========================= */
export const Message = () => {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const [fadeOutAll, setFadeOutAll] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  /* =========================
     RESPONSIVE VIDEO
  ========================= */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);

    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const backgroundImage = isMobile
    ? "/Mobile-V3.jpeg"
    : "/Desktop-V3.jpg";

  /* =========================
     AUDIO FADE IN
  ========================= */
  const startAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.volume = 0;
      await audio.play();

      let v = 0;
      const fade = setInterval(() => {
        if (v < 1) {
          v += 0.05;
          audio.volume = v;
        } else {
          clearInterval(fade);
        }
      }, 80);
    } catch {
      console.log("Audio blocked until user gesture");
    }
  };

  /* =========================
     AUDIO FADE OUT
  ========================= */
  const stopAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    let v = audio.volume;

    const fade = setInterval(() => {
      if (v > 0.05) {
        v -= 0.05;
        audio.volume = v;
      } else {
        audio.pause();
        audio.currentTime = 0;
        clearInterval(fade);
      }
    }, 80);
  };

  /* =========================
     START EXPERIENCE
  ========================= */
  const handleStart = async () => {
    setStarted(true);
    await startAudio();
  };

  /* =========================
     TYPEWRITER FLOW
     (NO ESLINT WARNING NOW)
  ========================= */
  useEffect(() => {
    if (!started || fadeOutAll) return;

    if (currentIndex < fullText.length) {
      const t = setTimeout(() => {
        setCurrentIndex((p) => p + 1);
      }, 90);

      return () => clearTimeout(t);
    } else {
      const t1 = setTimeout(() => {
        setShowFinal(true);

        const t2 = setTimeout(() => {
          setShowEnd(true);

          const t3 = setTimeout(() => {
            setFadeOutAll(true);
            stopAudio();
          }, 5000);

          return () => clearTimeout(t3);
        }, 2500);

        return () => clearTimeout(t2);
      }, 1500);

      return () => clearTimeout(t1);
    }
  }, [currentIndex, started, fadeOutAll]);

  /* =========================
     STOP AUDIO ON UNMOUNT
  ========================= */
  useEffect(() => {
    return () => stopAudio();
  }, []);

  /* =========================
     PARTICLES
  ========================= */
  const [particles] = useState(() =>
    Array.from({ length: 20 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 6 + Math.random() * 4,
    })),
  );

  const displayText = fullText.slice(0, currentIndex);

  /* =========================
     UI
  ========================= */
  return (
    <AnimatePresence>
      {!fadeOutAll && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 2 }}>
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: "100vh",
              overflow: "hidden",
              bgcolor: "black",
            }}
          >
            {/* TAP TO START */}
            {!started && (
              <Box
                onClick={handleStart}
                sx={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 99,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(0,0,0,0.92)",
                  color: "white",
                  fontSize: 20,
                  fontFamily: "Playfair Display",
                  cursor: "pointer",
                }}
              >
                🎵 Tap to Enter the Memory ♡
              </Box>
            )}

            {/* VIDEO */}
            {/* RESPONSIVE BACKGROUND IMAGE */}
            <Box
              component="img"
              src={backgroundImage}
              onLoad={() => setVideoLoaded(true)}
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(2px)",
                opacity: videoLoaded ? 0.8 : 0,
                transition: "opacity 2s ease",
              }}
            />

            {/* OVERLAY */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.6))",
              }}
            />

            {/* AUDIO */}
            <audio ref={audioRef} src="/Mella Vidaikodu.mp3" />

            {/* TEXT */}
            {started && !showFinal && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  px: 3,
                }}
              >
                <Typography
                  sx={{
                    color: "white",
                    fontSize: { xs: 12, md: 18 },
                    whiteSpace: "pre-wrap",
                    fontFamily: "Playfair Display",
                  }}
                >
                  {displayText}
                </Typography>
              </Box>
            )}

            {/* FINAL */}
            {showEnd && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.06, 1], opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  {/* MAIN TITLE */}
                  <Typography
                    sx={{
                      fontSize: { xs: 28, md: 56 },
                      fontWeight: 700,
                      background:
                        "linear-gradient(90deg, #ffffff, #c9a7ff, #ffffff)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      letterSpacing: 2,
                      textShadow: "0 0 20px rgba(255,255,255,0.3)",
                    }}
                  >
                    THE CHAPTER END
                  </Typography>

                  {/* SUB TEXT */}
                  <Typography
                    sx={{
                      fontSize: { xs: 14, md: 20 },
                      color: "rgba(255,255,255,0.75)",
                      fontWeight: 400,
                      marginTop: "8px",
                      letterSpacing: 1,
                      textShadow: "0 0 10px rgba(0,0,0,0.6)",
                    }}
                  >
                    Thank you for everything ♡
                  </Typography>

                   <Typography
                    sx={{
                      fontSize: { xs: 14, md: 20 },
                      color: "rgba(255,255,255,0.75)",
                      fontWeight: 400,
                      marginTop: "8px",
                      letterSpacing: 1,
                      textShadow: "0 0 10px rgba(0,0,0,0.6)",
                    }}
                  >
                    Maranthuraatha Jerry🥺❤️‍🩹
                  </Typography>
                </motion.div>
              </Box>
            )}

            {/* PARTICLES */}
            <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              {particles.map((p, i) => (
                <motion.div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 3,
                    height: 3,
                    background: "white",
                    borderRadius: "50%",
                    left: `${p.left}%`,
                    top: `${p.top}%`,
                  }}
                  animate={{ y: [0, -180], opacity: [0, 0.5, 0] }}
                  transition={{
                    duration: p.duration,
                    repeat: Infinity,
                    delay: p.delay,
                  }}
                />
              ))}
            </Box>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
