import { useEffect, useRef, useState, useCallback } from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

/* ================= CONTENT ================= */
const content =
  "Happy Birthday my Constant One ❤️ Since 2022, you were not just part of my days, you were part of my life. " +
  "Three years of memories slowly turned into distance and silence without us even realizing it. " +
  "Now time has passed, and we are standing at different points in our journey. " +
  "I don’t know when we will meet again, or if life will ever bring us back the same way. " +
  "But even in this distance, you still feel close to my heart. " +
  "Today feels less like a celebration and more like a memory I don’t want to lose. " +
  "I miss you deeply ✨ And no matter how far life takes us, you will always remain a beautiful chapter in my story.";

export const CinematicBirthday = () => {
  const [started, setStarted] = useState(false);
  const [visibleChars, setVisibleChars] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<number | null>(null);

  const characters = content.split("");

  /* ================= TEXT ANIMATION ================= */
  const startText = useCallback(() => {
    setVisibleChars(0);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= characters.length) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, 70);
  }, [characters.length]);

  /* ================= START EVERYTHING ================= */
  const handleStart = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setStarted(true);

    try {
      audio.volume = 0;
      await audio.play();

      // 🎵 fade in music
      const fadeIn = setInterval(() => {
        if (audio.volume < 0.9) {
          audio.volume += 0.05;
        } else {
          clearInterval(fadeIn);
        }
      }, 80);

      startText();
    } catch {
      console.log("Audio blocked");
    }
  };

  /* ================= CLEANUP ================= */
  useEffect(() => {
  const audio = audioRef.current; // 👈 capture once

  const playAudio = async () => {
    try {
      if (!audio) return;

      audio.volume = 0;
      await audio.play();

      const fadeIn = setInterval(() => {
        if (audio.volume < 0.9) {
          audio.volume += 0.05;
        } else {
          clearInterval(fadeIn);
        }
      }, 80);

      startText();
    } catch {
      document.addEventListener("click", playAudio, { once: true });
    }
  };

  playAudio();

  return () => {
    if (audio) {
      const fadeOut = setInterval(() => {
        if (audio.volume > 0.05) {
          audio.volume -= 0.05;
        } else {
          clearInterval(fadeOut);
          audio.pause();
          audio.currentTime = 0;
        }
      }, 80);
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };
}, [startText]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        background:
          "radial-gradient(circle at center, #0a0a0a 0%, #050816 55%, #000 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2.5, sm: 4, md: 8 },
      }}
    >
      {/* ================= AUDIO ================= */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/BgmforFinal.mp3" type="audio/mp3" />
      </audio>

      <Box sx={{ maxWidth: 900, width: "100%" }}>
        {/* ================= BANNER ================= */}
        <Box
          sx={{
            width: "100%",
            height: { xs: 200, sm: 260, md: 320 },
            borderRadius: "18px",
            mb: 4,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box
            component="img"
            src="/Banner.jpg"
            alt="Birthday Banner"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.95)",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.55))",
            }}
          />
        </Box>

        {/* ================= TAP TO CONTINUE ================= */}
        {!started && (
          <Box
            onClick={handleStart}
            sx={{
              textAlign: "center",
              cursor: "pointer",
              py: 2,
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontSize: { xs: "1.2rem", md: "1.5rem" },
                fontWeight: 800,
                animation: "pulse 1.5s infinite",
              }}
            >
              Tap to Continue ✨
            </Typography>

            <style>
              {`
                @keyframes pulse {
                  0% { transform: scale(1); opacity: 0.7; }
                  50% { transform: scale(1.05); opacity: 1; }
                  100% { transform: scale(1); opacity: 0.7; }
                }
              `}
            </style>
          </Box>
        )}

        {/* ================= TEXT ================= */}
        {started && (
          <Typography
            component="div"
            sx={{
              color: "#F5C16C",
              fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.15rem" },
              lineHeight: 1.9,
              letterSpacing: "0.3px",
              fontFamily: "'Inter', sans-serif",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {characters.slice(0, visibleChars).map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "inline" }}
              >
                {char}
              </motion.span>
            ))}
          </Typography>
        )}

        {/* ================= FINAL LINE ================= */}
        {started && visibleChars >= characters.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Typography
              sx={{
                mt: 3,
                color: "#FFD60A",
                fontSize: { xs: "1.1rem", md: "1.5rem" },
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
              }}
            >
              This feels like a goodbye… but not to the memories. Miss you Sooniyakaari 🥺
            </Typography>
          </motion.div>
        )}
      </Box>
    </Box>
  );
};