import { Avatar, Box, Button, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { CoverflowSlider } from "../organism/CoverflowSlider";
import { CoverflowCard } from "../organism/CoverflowCard";
import { AnimatedDivider } from "../organism/animationDivide";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const memories = [
  { id: 1, year: "2021", image: "/M1.jpg", title: "Unexpectedly Close", description: "Still surprised we became this close 😂" },
  { id: 2, year: "Forever", image: "/M2.jpg", title: "Chaos Partner", description: "Professional overthinkers since day one." },
  { id: 3, year: "2022", image: "/M3.jpg", title: "Comfort Person", description: "Life became less boring after you." },
  { id: 4, year: "2023", image: "/M4.jpg", title: "Favorite Human", description: "One of my favorite humans ❤️" },
  { id: 5, year: "Forever", image: "/M5.jpg" },
  { id: 6, year: "Forever", image: "/M6.jpg" },
  { id: 7, year: "Forever", image: "/M7.jpg" },
  { id: 8, image: "/M8.jpg" },
  { id: 9, image: "/M9.jpg" },
];

export const BondSection = () => {
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [musicStarted, setMusicStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);

 const handleStart = () => {
  const audio = audioRef.current;
  if (!audio) return;

  setMusicStarted(true);
  setShowContent(true);

  audio.volume = 0;

  audio.play().catch(() => {});

  // 🎧 FADE IN
  const fadeIn = setInterval(() => {
    if (audio.volume < 0.9) {
      audio.volume = Math.min(audio.volume + 0.05, 0.9);
    } else {
      clearInterval(fadeIn);
    }
  }, 80);
};
useEffect(() => {
  const audio = audioRef.current; // ✅ snapshot reference

  if (!audio) return;

  const fadeIn = () => {
    audio.volume = 0;

    const interval = setInterval(() => {
      if (audio.volume < 0.9) {
        audio.volume = Math.min(audio.volume + 0.05, 0.9);
      } else {
        clearInterval(interval);
      }
    }, 80);
  };

  const playAudio = async () => {
    try {
      await audio.play();
      fadeIn();
    } catch {
      document.addEventListener("click", playAudio, { once: true });
    }
  };

  playAudio();

  return () => {
    // ✅ use local variable, NOT audioRef.current
    const fadeOutAudio = audio;

    if (!fadeOutAudio) return;

    const fadeOut = setInterval(() => {
      if (fadeOutAudio.volume > 0.05) {
        fadeOutAudio.volume = Math.max(fadeOutAudio.volume - 0.05, 0);
      } else {
        clearInterval(fadeOut);
        fadeOutAudio.pause();
        fadeOutAudio.currentTime = 0;
      }
    }, 80);
  };
}, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        position: "relative",
        background: "linear-gradient(135deg, #050816 0%, #0b1023 50%, #050816 100%)",
        px: { xs: 2, md: 3 },
        py: { xs: 4, md: 6 },
      }}
    >
      {/* 🎧 AUDIO */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/Nalla Nanban.mp3" type="audio/mp3" />
      </audio>

      {/* ✨ TAP TO MAGIC */}
      {!musicStarted && (
        <Box
          onClick={handleStart}
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle, rgba(0,0,0,0.7), rgba(5,8,22,0.95))",
            cursor: "pointer",
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontSize: { xs: "1.5rem", md: "2.5rem" },
              fontWeight: 800,
              animation: "pulse 1.8s infinite",
            }}
          >
            Tap to Magic ✨
          </Typography>

          <style>
            {`
              @keyframes pulse {
                0% { transform: scale(1); opacity: 0.8; }
                50% { transform: scale(1.05); opacity: 1; }
                100% { transform: scale(1); opacity: 0.8; }
              }
            `}
          </style>
        </Box>
      )}

      {/* 🌟 MAIN CONTENT (delayed) */}
      {showContent && (
        <Box>
          {/* HEADER */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
            <Box sx={{textAlign:"center"}}>
              <Typography sx={{ color: "#fff", fontWeight: 900, fontSize: { xs: "1.8rem", md: "4rem" } }}>
                From random conversations…
              </Typography>

              <Typography sx={{ color: "rgba(255,255,255,0.7)", mt: 1 }}>
                to becoming one of the most important people in my life ❤️
              </Typography>
            </Box>
          </motion.div>

          <AnimatedDivider />

          {/* TITLE */}
          <Box sx={{textAlign:"center"}}>
            <Typography sx={{ color: "#fff", fontWeight: 900, fontSize: { xs: "1.8rem", md: "3.5rem" } }}>
              Our Memories ✨
            </Typography>
          </Box>

          {/* SLIDER */}
          <Box sx={{ mt: 3 }}>
            <CoverflowSlider
              autoPlayInterval={3000}
              cards={memories.map((m) => ({
                id: m.id,
                content: (
                  <CoverflowCard
                  borderColor="rgba(255,223,77,0.45)"
                    isActive
                    actionContent={
                      <Avatar
                        src={m.image}
                        variant="rounded"
                        sx={{
                          width: "100%",
                          height: { xs: 180, md: 260 },
                          borderRadius: "18px",
                        }}
                      />
                    }
                  />
                ),
              }))}
            />
          </Box>

          {/* TRANSITION SECTION */}
          <Box sx={{textAlign:"center", mt: 10}} >
            <Typography sx={{ color: "#fff", fontSize: { xs: "1.5rem", md: "3rem" } }}>
              Our friendship was never normal 😂
            </Typography>

            <Button
              onClick={() => navigate("/questions")}
              sx={{
                mt: 4,
                px: 5,
                py: 1.5,
                borderRadius: "999px",
                color: "#fff",
                border: "1px solid rgba(245,138,65,0.45)",
              }}
            >
              Ready? ✨
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};