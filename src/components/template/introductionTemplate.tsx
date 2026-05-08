import React, { useEffect, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

type Scene = 1 | 2 | 3 | 4;

type Particle = {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  size: number;
  xOffset: number;
};

export const IntroductionTemplate = (): React.ReactElement => {
  const navigate = useNavigate();

  const [scene, setScene] = useState<Scene>(1);

  /* =========================
      PARTICLES
  ========================= */

  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 70 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 5 + Math.random() * 5,
      size: 1 + Math.random() * 3,
      xOffset: -20 + Math.random() * 40,
    }))
  );

  /* =========================
      CINEMATIC TIMELINE
  ========================= */

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    /*
      TIMELINE:
      0s   -> Scene 1
      2s   -> Scene 2
      5s   -> Scene 3
      8s   -> Scene 4
    */

    timers.push(setTimeout(() => setScene(2), 2000));
    timers.push(setTimeout(() => setScene(3), 5000));
    timers.push(setTimeout(() => setScene(4), 8000));

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100dvh",

        width: "100%",

        overflowX: "hidden",
        overflowY:"auto",

        margin: 0,

        position: "relative",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        px: 3,

        background:
          "radial-gradient(circle at center, #1a1206 0%, #050505 60%, #000 100%)",
      }}
    >
      {/* =========================
          MAIN AMBIENT GLOW
      ========================= */}

      <Box
        sx={{
          position: "absolute",
          width: {
            xs: 300,
            md: 700,
          },
          height: {
            xs: 300,
            md: 700,
          },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,138,65,0.18), transparent 70%)",
          filter: "blur(120px)",
          zIndex: 0,
        }}
      />

      {/* =========================
          LIGHT BLOOM TOP
      ========================= */}

      <Box
        sx={{
          position: "absolute",
          top: "-15%",
          width: "100%",
          height: "50%",
          background: `
            linear-gradient(
              180deg,
              rgba(245,138,65,0.12) 0%,
              rgba(245,138,65,0.02) 40%,
              transparent 100%
            )
          `,
          filter: "blur(70px)",
          zIndex: 0,
        }}
      />

      {/* =========================
          OUTER DIAMOND WITH PREMIUM GLOW
      ========================= */}

      <motion.div
        animate={{
          rotate: [45, 47, 45],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            width: {
              xs: 200,
              sm: 260,
              md: 340,
            },
            height: {
              xs: 200,
              sm: 260,
              md: 340,
            },

            border: "2.5px solid rgba(245,138,65,0.95)",
            borderRadius: "2px",

            boxShadow: `
              0 0 15px rgba(245,138,65,0.6),
              0 0 40px rgba(245,138,65,0.4),
              0 0 80px rgba(245,138,65,0.2),
              inset 0 0 25px rgba(245,138,65,0.15),
              inset 0 0 15px rgba(255,255,255,0.02)
            `,

            transition: "all 0.3s ease",

            "&:hover": {
              boxShadow: `
                0 0 25px rgba(245,138,65,0.8),
                0 0 50px rgba(245,138,65,0.5),
                0 0 100px rgba(245,138,65,0.3),
                inset 0 0 30px rgba(245,138,65,0.2)
              `,
            }
          }}
        />
      </motion.div>

      {/* =========================
          INNER GLOW
      ========================= */}

      <Box
        sx={{
          position: "absolute",
          width: {
            xs: 180,
            md: 280,
          },
          height: {
            xs: 180,
            md: 280,
          },

          transform: "rotate(45deg)",

          background:
            "radial-gradient(circle, rgba(245,138,65,0.14), transparent 70%)",

          filter: "blur(30px)",

          zIndex: 0,
        }}
      />

      {/* =========================
          FLOATING PARTICLES WITH ENHANCED EFFECTS
      ========================= */}

      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.size > 2 
              ? `radial-gradient(circle, #FFD60A, #F58A41)`
              : "#F58A41",
            boxShadow: p.size > 2 
              ? "0 0 12px rgba(255,214,10,0.9), 0 0 25px rgba(245,138,65,0.6)"
              : "0 0 8px rgba(245,138,65,0.7)",
            pointerEvents: "none",
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [0, -150, -200],
            x: [p.xOffset, 0],
            opacity: [0, 0.9, 0.6, 0],
            scale: [0.8, 1, 0.9, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* =========================
          CONTENT
      ========================= */}

      <Box
        sx={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          width: "100%",
          maxWidth: "850px",
        }}
      >
        <AnimatePresence mode="wait">
          {/* =========================
              SCENE 1
          ========================= */}

          {scene === 1 && (
            <motion.div
              key="scene1"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: {
                    xs: "0.95rem",
                    sm: "1.1rem",
                    md: "1.3rem",
                  },
                  letterSpacing: "4px",
                  fontWeight: 500,
                  textTransform: "uppercase",
                }}
              >
                Loading something special…
              </Typography>
            </motion.div>
          )}

          {/* =========================
              SCENE 2
          ========================= */}

          {scene === 2 && (
            <motion.div
              key="scene2"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1.3, ease: "easeOut" }}
            >
              <Typography
                sx={{
                  color: "#fff",
                  fontWeight: 900,
                  lineHeight: 1.05,
                  fontSize: {
                    xs: "2rem",
                    sm: "2.8rem",
                    md: "5rem",
                  },
                  textShadow: "0 0 50px rgba(245,138,65,0.4), 0 4px 20px rgba(0,0,0,0.5)",
                  letterSpacing: "-1px",
                }}
              >
                Hey Birthday Girl 🎂
              </Typography>
            </motion.div>
          )}

          {/* =========================
              SCENE 3
          ========================= */}

          {scene === 3 && (
            <motion.div
              key="scene3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: {
                    xs: "1rem",
                    sm: "1.15rem",
                    md: "1.4rem",
                  },
                  lineHeight: 1.6,
                  fontWeight: 400,
                }}
              >
                I made something small… just for you.
              </Typography>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              >
                <Typography
                  sx={{
                    color: "#FFD60A",
                    mt: { xs: 2, md: 3 },
                    fontWeight: 800,
                    textShadow: "0 0 25px rgba(255,214,10,0.5), 0 0 15px rgba(245,138,65,0.3)",
                    fontSize: {
                      xs: "1.3rem",
                      sm: "1.6rem",
                      md: "1.9rem",
                    },
                    letterSpacing: "0.5px",
                  }}
                >
                  A moment you will remember ❤️
                </Typography>
              </motion.div>
            </motion.div>
          )}

          {/* =========================
              SCENE 4
          ========================= */}

          {scene === 4 && (
            <motion.div
              key="scene4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
            >
              <Typography
                sx={{
                  color: "#fff",
                  mb: { xs: 3, sm: 4, md: 5 },
                  fontWeight: 700,
                  lineHeight: 1.5,
                  fontSize: {
                    xs: "1.15rem",
                    sm: "1.5rem",
                    md: "2.2rem",
                  },
                  letterSpacing: "0.3px",
                }}
              >
                Let’s make this moment special ❤️
              </Typography>

              {/* BUTTON */}

              <motion.div
                whileHover={{
                  scale: 1.08,
                  y: -5,
                }}
                whileTap={{
                  scale: 0.94,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Button
                  onClick={() => navigate("/bond")}
                  sx={{
                    color: "#fff",
                    border: "1.5px solid rgba(245,138,65,0.9)",
                    borderRadius: "50px",
                    px: {
                      xs: 4,
                      sm: 5,
                      md: 7,
                    },
                    py: {
                      xs: 1.3,
                      md: 1.8,
                    },
                    fontSize: {
                      xs: "0.95rem",
                      sm: "1rem",
                      md: "1.1rem",
                    },
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1.5px",
                    backdropFilter: "blur(16px)",
                    background: "linear-gradient(135deg, rgba(245,138,65,0.18), rgba(255,214,10,0.08))",
                    boxShadow: "0 0 30px rgba(245,138,65,0.3), 0 8px 20px rgba(0,0,0,0.3), inset 0 0 15px rgba(255,255,255,0.06)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                      transition: "left 0.6s ease",
                    },
                    "&:hover": {
                      border: "1.5px solid rgba(255,214,10,0.9)",
                      background: "linear-gradient(135deg, rgba(245,138,65,0.25), rgba(255,214,10,0.12))",
                      boxShadow: "0 0 50px rgba(245,138,65,0.5), 0 12px 30px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,255,255,0.08)",
                      "&::before": {
                        left: "100%",
                      }
                    },
                    "&:active": {
                      background: "linear-gradient(135deg, rgba(245,138,65,0.3), rgba(255,214,10,0.15))",
                    }
                  }}
                >
                  Continue ✨
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </Box>
  );
};