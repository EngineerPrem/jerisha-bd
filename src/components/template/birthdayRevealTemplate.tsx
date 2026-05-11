import { useEffect, useState, useRef } from "react";
import { Box, Typography, Container } from "@mui/material";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* =========================
   DATA
========================= */

interface MemoryCard {
  year: number;
  title: string;
  emotion: string;
  image: string;
  glowColor: string;
  glowColorSecondary?: string;
}

const memoryCards: MemoryCard[] = [
  {
    year: 1,
    title: "Year 1 — The Beginning 🎉",
    emotion: "Warm, innocent start of journey",
    image:
      "/Birthday 1.jpg",
    glowColor: "rgba(255, 183, 77, 0.6)",
  },
  {
    year: 2,
    title: "Year 2 — Growing Memories 💫",
    emotion: "Stronger bond, deeper connection",
    image:
      "Birthday 2.jpg",
    glowColor: "rgba(156, 39, 176, 0.6)",
    glowColorSecondary: "rgba(233, 30, 99, 0.4)",
  },
  {
    year: 3,
    title: "Year 3 — Today ❤️",
    emotion: "The moment where everything feels alive",
    image:
      "/Birthday 3.jpeg",
    glowColor: "rgba(255, 215, 0, 0.7)",
    glowColorSecondary: "rgba(255, 192, 203, 0.5)",
  },
];

/* =========================
   INTRO LIGHT BURST
========================= */

const IntroReveal = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.2, duration: 1.2 }}
      style={{
        position: "fixed",
        inset: 0,
        background:
          "radial-gradient(circle at center, rgba(255,215,0,0.8), rgba(0,0,0,1))",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
};

/* =========================
   YEAR COUNTER
========================= */

const YearCounter = () => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setCount(i);
        if (i >= 3) clearInterval(interval);
      }, 600);
    }
  }, [isInView]);

  return (
    <motion.div ref={ref} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
      <Typography
        sx={{
          fontSize: { xs: "4rem", md: "7rem" },
          fontWeight: 900,
          textAlign: "center",
          background: "linear-gradient(135deg,#FFD700,#FF4D8D,#9C27B0)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {count}
      </Typography>
    </motion.div>
  );
};

/* =========================
   MEMORY CARD
========================= */

const MemoryCardComponent = ({
  card,
  index,
}: {
  card: MemoryCard;
  index: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.3, duration: 0.9 }}
      style={{ marginBottom: "5rem" }}
    >
      <Typography
        sx={{
          textAlign: "center",
          fontSize: { xs: "1.5rem", md: "2.2rem" },
          color: "#fff",
          mb: 2,
          textShadow: `0 0 20px ${card.glowColor}`,
        }}
      >
        {card.title}
      </Typography>

      <Box
  sx={{
    borderRadius: 4,
    overflow: "hidden",
    border: `2px solid ${card.glowColor}`,
    boxShadow: `0 0 40px ${card.glowColor}`,

    width: {
      xs: "100%",      // mobile full width
      sm: "95%",
      md: "650px",     // 🎯 desktop controlled width
      lg: "1000px",    // 🎬 cinematic wide screen
    },

    height: {
      xs: 320,
      sm: 450,
      md: 100,         // 🎯 desktop height increased
      lg: 720,
    },

    mx: "auto", // center the card
  }}

>
        <motion.img
  src={card.image}
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }}
  animate={{ scale: [1, 1.05, 1] }}
  transition={{ duration: 10, repeat: Infinity }}
/>
      </Box>

      <Typography
        sx={{
          textAlign: "center",
          mt: 2,
          color: "rgba(255,255,255,0.7)",
          fontStyle: "italic",
        }}
      >
        {card.emotion}
      </Typography>
    </motion.div>
  );
};

/* =========================
   MAIN COMPONENT
========================= */

export const BirthdayRevealTemplate=()=> {
    const navigate = useNavigate();
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "radial-gradient(circle,#1a001f,#000)",
        color: "#fff",
        overflow: "hidden",
        position: "relative",
        py: 8,
      }}
    >
      <IntroReveal />

      {/* HERO */}
      <Container sx={{ textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Typography sx={{ fontSize: { xs: "2rem", md: "3.5rem" }, fontWeight: 700 }}>
            🎂 Happy Birthday Constant One
          </Typography>

          <Typography sx={{ mt: 1, fontSize: "1.2rem", opacity: 0.8 }}>
            You are not just a memory… you are my emotional home ❤️
          </Typography>

          <Typography sx={{ mt: 2, opacity: 0.6 }}>
            3 years... 3 chapters... one soul connection ✨
          </Typography>
        </motion.div>

        <YearCounter />
      </Container>

      {/* TIMELINE */}
      <Container sx={{ mt: 10 }}>
        {memoryCards.map((card, i) => (
          <MemoryCardComponent key={card.year} card={card} index={i} />
        ))}
      </Container>

      {/* FINAL MESSAGE */}
      <motion.div
  initial={{ opacity: 0, y: 50, scale: 0.98, filter: "blur(10px)" }}
  whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
  transition={{
    duration: 1.2,
    ease: "easeOut",
  }}
  viewport={{ once: true, amount: 0.6 }}
>
  <Typography
    sx={{
      textAlign: "center",
      fontSize: { xs: "1.2rem", md: "1.8rem" },
      mt: 8,
      px: 2,
      color: "#fff",
      fontFamily: "Poppins, sans-serif",
      letterSpacing: "0.5px",
      textShadow: "0 0 25px rgba(255,192,203,0.25)",
    }}
  >
    No more birthdays like this… just memories, and a feeling that still refuses to leave.
  </Typography>
</motion.div>
<motion.div
  initial={{ opacity: 0, y: 30, scale: 0.95 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  style={{ textAlign: "center", marginTop: "3rem" }}
>
  <motion.button
    onClick={() => navigate("/finalMessage")}
    whileHover={{
      scale: 1.1,
      boxShadow: "0 0 30px rgba(255, 215, 0, 0.6)",
      letterSpacing: "2px",
    }}
    whileTap={{ scale: 0.95 }}
    animate={{
      boxShadow: [
        "0 0 10px rgba(255,215,0,0.2)",
        "0 0 25px rgba(255,105,180,0.3)",
        "0 0 10px rgba(255,215,0,0.2)",
      ],
    }}
    transition={{
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    style={{
      padding: "14px 34px",
      borderRadius: "40px",
      border: "1px solid rgba(255,255,255,0.25)",
      background:
        "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,105,180,0.15))",
      color: "#fff",
      fontSize: "1rem",
      cursor: "pointer",
      backdropFilter: "blur(12px)",
      fontFamily: "Poppins, sans-serif",
      transition: "all 0.3s ease",
    }}
  >
    Continue →
  </motion.button>
</motion.div>
    </Box>
  );
}