import { motion } from "framer-motion";
import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const IntroductionTemplate = () => {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  // Mouse Parallax Effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () =>
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
  }, []);

  // Stable Particles
  const [particles] = useState(() =>
    [...Array(35)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 2 + Math.random() * 3,
      duration: 2 + Math.random() * 4,
      delay: Math.random() * 5,
    }))
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        position: "relative",
        overflowX: "hidden",
        background:
          "linear-gradient(135deg, #000000 0%, #080012 40%, #13001d 70%, #000000 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      {/* FULL SCREEN CINEMATIC ROTATING BACKGROUND */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 90,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            top: "-50%",
            left: "-50%",
            width: "200vw",
            height: "200vh",
            transformOrigin:
              "center center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              background: `
                conic-gradient(
                  from 0deg,
                  rgba(138,43,226,0.22),
                  rgba(75,0,130,0.18),
                  rgba(219,112,147,0.16),
                  rgba(65,105,225,0.14),
                  rgba(138,43,226,0.22)
                )
              `,
              filter: "blur(160px)",
              transform: "scale(1.4)",
            }}
          />
        </motion.div>
      </Box>

      {/* Cinematic Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, transparent 20%, rgba(0,0,0,0.7) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Floating Orbs */}
      {[
        {
          size: 420,
          top: "8%",
          left: "10%",
          color:
            "rgba(138,43,226,0.35)",
          duration: 18,
        },
        {
          size: 350,
          bottom: "10%",
          right: "10%",
          color:
            "rgba(219,112,147,0.25)",
          duration: 22,
        },
        {
          size: 300,
          top: "50%",
          right: "18%",
          color:
            "rgba(65,105,225,0.2)",
          duration: 16,
        },
      ].map((orb, index) => (
        <motion.div
          key={index}
          animate={{
            x: [0, 50, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(80px)",
            zIndex: 1,
            top: orb.top,
            left: orb.left,
            bottom: orb.bottom,
            right: orb.right,
          }}
        />
      ))}

      {/* Twinkling Particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.4, 0.5],
          }}
          transition={{
            duration:
              particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
          style={{
            position: "absolute",
            top: `${particle.top}%`,
            left: `${particle.left}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            borderRadius: "50%",
            background:
              "rgba(255,255,255,0.9)",
            boxShadow:
              "0 0 12px rgba(255,255,255,0.8)",
            zIndex: 2,
          }}
        />
      ))}

      {/* MAIN CONTENT */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 5,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.92,
            y: 60,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            width: "100%",
            maxWidth: "920px",
            position: "relative",
          }}
        >
          {/* Card Glow */}
          <motion.div
            animate={{
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              inset: "-30px",
              background:
                "radial-gradient(circle, rgba(138,43,226,0.35) 0%, transparent 70%)",
              filter: "blur(70px)",
              zIndex: -1,
            }}
          />

          {/* Glass Card */}
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: {
                xs: "24px",
                md: "34px",
              },
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
              border:
                "1px solid rgba(255,255,255,0.12)",
              backdropFilter:
                "blur(24px)",
              boxShadow:
                "0 8px 50px rgba(0,0,0,0.5), 0 0 40px rgba(138,43,226,0.2)",
              px: {
                xs: 3,
                sm: 5,
                md: 8,
              },
              py: {
                xs: 6,
                sm: 7,
                md: 9,
              },
            }}
          >
            {/* Rotating Border */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                inset: "-2px",
                borderRadius:
                  "inherit",
                background:
                  "conic-gradient(from 0deg, transparent, rgba(138,43,226,0.4), transparent)",
                zIndex: -1,
              }}
            />

            {/* Light Reflection */}
            <motion.div
              animate={{
                x: [
                  "-120%",
                  "120%",
                ],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 2,
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "40%",
                height: "100%",
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                transform:
                  "skewX(-20deg)",
              }}
            />

            {/* Content */}
            <Box
              sx={{
                position: "relative",
                zIndex: 5,
                textAlign: "center",
              }}
            >
              {/* Heading */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.4,
                  duration: 1,
                }}
              >
                <Typography
                  sx={{
                    fontFamily:
                      "'Cinzel', serif",
                    fontWeight: 700,
                    lineHeight: 1.3,
                    letterSpacing:
                      "0.03em",
                    fontSize: {
                      xs: "2rem",
                      sm: "2.8rem",
                      md: "4rem",
                    },
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #e6c7ff 50%, #ffffff 100%)",
                    WebkitBackgroundClip:
                      "text",
                    WebkitTextFillColor:
                      "transparent",
                    textShadow:
                      "0 0 40px rgba(138,43,226,0.6)",
                  }}
                >
                  Some people enter
                  life…
                  <br />
                  and unknowingly
                  become
                  <br />
                  part of our soul.
                </Typography>
              </motion.div>

              {/* Divider */}
              <motion.div
                initial={{
                  opacity: 0,
                  scaleX: 0,
                }}
                animate={{
                  opacity: 1,
                  scaleX: 1,
                }}
                transition={{
                  delay: 0.8,
                  duration: 1,
                }}
              >
                <Box
                  sx={{
                    width: {
                      xs: "90px",
                      md: "130px",
                    },
                    height: "2px",
                    mx: "auto",
                    my: {
                      xs: 4,
                      md: 5,
                    },
                    background:
                      "linear-gradient(90deg, transparent, #8a2be2, transparent)",
                    boxShadow:
                      "0 0 25px rgba(138,43,226,0.9)",
                  }}
                />
              </motion.div>

              {/* Sub Text */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1,
                  duration: 1,
                }}
              >
                <Typography
                  sx={{
                    fontFamily:
                      "'Poppins', sans-serif",
                    color:
                      "rgba(255,255,255,0.82)",
                    lineHeight: 1.9,
                    fontWeight: 300,
                    maxWidth:
                      "720px",
                    mx: "auto",
                    mb: {
                      xs: 5,
                      md: 6,
                    },
                    fontSize: {
                      xs: "1rem",
                      sm: "1.08rem",
                      md: "1.22rem",
                    },
                  }}
                >
                  This is not just a
                  birthday website.
                  <br />
                  This is a small piece
                  of memories,
                  friendship, pain,
                  laughter, and people
                  I never want to lose.
                </Typography>
              </motion.div>

              {/* Button */}
              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >
                <Button
                  variant="outlined"
                  onClick={() => navigate("/memories")}
                  sx={{
                    position:
                      "relative",
                    overflow: "hidden",
                    borderRadius:
                      "60px",
                    px: {
                      xs: 5,
                      md: 6,
                    },
                    py: {
                      xs: 1.7,
                      md: 2,
                    },
                    fontSize: {
                      xs: "1rem",
                      md: "1.1rem",
                    },
                    fontWeight: 600,
                    fontFamily:
                      "'Poppins', sans-serif",
                    textTransform:
                      "none",
                    color: "#fff",
                    border:
                      "1.5px solid rgba(138,43,226,0.7)",
                    background:
                      "linear-gradient(135deg, rgba(138,43,226,0.16), rgba(75,0,130,0.12))",
                    backdropFilter:
                      "blur(10px)",
                    boxShadow:
                      "0 0 35px rgba(138,43,226,0.45)",
                    transition:
                      "all 0.35s ease",
                    "&:hover": {
                      border:
                        "1.5px solid rgba(255,255,255,0.7)",
                      background:
                        "linear-gradient(135deg, rgba(138,43,226,0.25), rgba(75,0,130,0.22))",
                      boxShadow:
                        "0 0 60px rgba(138,43,226,0.75)",
                    },
                  }}
                >
                  Enter My Story
                </Button>
              </motion.div>
            </Box>
          </Box>
        </motion.div>
      </Container>

      {/* Mouse Parallax Light Rays */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          x: mousePosition.x,
          y: mousePosition.y,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "12%",
            left: "8%",
            width: "2px",
            height: "220px",
            background:
              "linear-gradient(180deg, transparent, rgba(138,43,226,0.35), transparent)",
            transform:
              "rotate(35deg)",
            filter: "blur(1px)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: "18%",
            right: "12%",
            width: "2px",
            height: "250px",
            background:
              "linear-gradient(180deg, transparent, rgba(219,112,147,0.3), transparent)",
            transform:
              "rotate(-30deg)",
            filter: "blur(1px)",
          }}
        />
      </motion.div>
    </Box>
  );
};