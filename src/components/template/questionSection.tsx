import { useState, useRef, useEffect, memo } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Snackbar,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

/* =========================
   QUESTIONS DATA
========================= */

interface Question {
  id: number;
  question: string;
  subtitle: string;
  videoUrl: string;
  glowColor: string;
}

const questionsData: Question[] = [
  {
    id: 1,
    question: "Describe our bond in your own words.", 
    subtitle: "Some friendships are difficult to explain.",
    videoUrl: "/Monkey Dance.mp4",
    glowColor: "#9b59b6",
  },
  {
    id: 2,
    question: "Which memory of us still makes you laugh instantly?",
    subtitle: "Some moments never stop being funny.",
    videoUrl: "/Lungi Dance.mp4",
    glowColor: "#ff4da6",
  },
  {
  id: 3,
   question: "If someone asks about me, what would you tell them?",
  subtitle: "I wonder how you describe me to others",
  videoUrl: "/House arrest.mp4",
  glowColor: "#00c6ff",
},
{
  id: 4,
  question: "Dedicate one song to me.",
  subtitle: "A song that reminds you of us.",
  videoUrl: "/Monkey Style.mp4",
  glowColor: "#ff9f43",
},
{
  id: 5,
  question: "What do you think is our friendship anthem song?",
  subtitle: "One song that feels exactly like us.",
  videoUrl: "/One leg walking.mp4",
  glowColor: "#ff5e57",
},
{
  id: 6,
  question: "If one day I leave… or leave this world, would you still think about me?",
  subtitle: "And if you do… what would you remember the most?",
  videoUrl: "/Sales.mp4",
  glowColor: "#feca57",
},
];

/* =========================
   STYLED COMPONENTS
========================= */

const PageContainer = styled(Box)({
  position: "fixed",
  inset: 0,
  width: "100vw",
  height: "100vh",
  overflowY: "auto",
  overflowX: "hidden",
  background: "#000",
  fontFamily: "'Poppins', sans-serif",
});

const BackgroundVideo = styled("video")({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  filter: "blur(70px) brightness(0.35)",
  transform: "scale(1.2)",
  zIndex: 1,
});

const Overlay = styled(Box)({
  position: "absolute",
  inset: 0,
  zIndex: 2,
  background:
    "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.92))",
});

const MainContent = styled(Box)({
  position: "relative",
  zIndex: 10,
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "3rem 1rem",

  "@media (max-width: 600px)": {
    padding: "2rem 1rem",
  },
});

const ContentWrapper = styled(Box)({
  width: "100%",
  maxWidth: "620px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

const ProgressText = styled(Typography)({
  position: "fixed",
  top: "25px",
  right: "30px",
  zIndex: 100,
  color: "rgba(255,255,255,0.6)",
  fontFamily: "'Cinzel', serif",
  letterSpacing: "0.3em",
  fontSize: "1rem",

  "@media (max-width: 600px)": {
    top: "15px",
    right: "18px",
    fontSize: "0.8rem",
  },
});

const VideoCard = styled(motion.div)({
  position: "relative",
  width: "100%",
  maxWidth: "360px",
  height: "560px",
  borderRadius: "32px",
  overflow: "hidden",
  backdropFilter: "blur(20px)",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",

  "@media (max-width: 768px)": {
    maxWidth: "320px",
    height: "500px",
  },

  "@media (max-width: 600px)": {
    width: "88vw",
    height: "70vh",
    maxHeight: "520px",
    minHeight: "430px",
  },

  "@media (max-width: 400px)": {
    width: "92vw",
    height: "68vh",
  },
});

const PortraitVideo = styled("video")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const InputField = styled(TextField)({
  width: "100%",

  "& .MuiOutlinedInput-root": {
    borderRadius: "22px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(16px)",
    color: "#fff",

    "& fieldset": {
      borderColor: "rgba(255,255,255,0.15)",
      borderWidth: "2px",
    },

    "&:hover fieldset": {
      borderColor: "rgba(255,255,255,0.35)",
    },

    "&.Mui-focused fieldset": {
      borderWidth: "2px",
    },
  },

  "& .MuiInputBase-input": {
    color: "#fff",
    fontSize: "1rem",

    "&::placeholder": {
      color: "rgba(255,255,255,0.45)",
      opacity: 1,
    },
  },
});

const NextButton = styled(Button)({
  marginTop: "2rem",
  padding: "1rem 3rem",
  borderRadius: "100px",
  color: "#fff",
  fontWeight: 700,
  textTransform: "none",
  fontSize: "1rem",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.2)",
  background: "rgba(255,255,255,0.08)",
  overflow: "hidden",
  position: "relative",

  "&:hover": {
    transform: "translateY(-2px)",
    background: "rgba(255,255,255,0.14)",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: "-100%",
    left: "-100%",
    width: "300%",
    height: "300%",
    background:
      "linear-gradient(45deg, transparent, rgba(255,255,255,0.15), transparent)",
    animation: "shine 5s linear infinite",
  },

  "@keyframes shine": {
    "0%": {
      transform: "translateX(-100%) rotate(45deg)",
    },
    "100%": {
      transform: "translateX(100%) rotate(45deg)",
    },
  },
});

const SHEET_API =
  "https://script.google.com/macros/s/AKfycbweuWvwDe9KeqTE_YIPE1kMrs3ETTgqFvv0vsIJ6EtTnVfLIEZ9tyHdM02hxusvcNJI/exec";

const sendToSheet = async (answer: string, question: string) => {
  try {
    const response = await fetch(SHEET_API, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        question,
        answer,
      }),
    });

    const text = await response.text();
    console.log("Saved", text);
    return true;

  } catch (err) {
    console.log("Sheet Error:", err);
    return false;
  }
};



/* =========================
   FLOATING PARTICLES
========================= */
const generateParticles = () => {
  return Array.from({ length: 40 }).map(() => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 5 + 2,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));
};

const FloatingParticles = memo(({ color }: { color: string }) => {
  const [particles] = useState(() => generateParticles());

  const [screen, setScreen] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const update = () => {
      setScreen({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        zIndex: 3,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {particles.map((p, i) => (
        <motion.div
          key={i}
          initial={{
            x: p.x * screen.width,
            y: p.y * screen.height,
            opacity: 0,
            scale: 0,
          }}
          animate={{
            y: [0, -200],
            opacity: [0, 0.6, 0],
            scale: [0, 1.2, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 15px ${color}`,
          }}
        />
      ))}
    </Box>
  );
});

FloatingParticles.displayName = "FloatingParticles";


/* =========================
   MAIN COMPONENT
========================= */

export const QuestionsPage=()=> {
  const [countdown, setCountdown] = useState<number | null>(null);
const [isWaiting, setIsWaiting] = useState(false);
  const navigate = useNavigate();
const audioRef = useRef<HTMLAudioElement | null>(null);
const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<string[]>(
    Array(questionsData.length).fill("")
  );
  const [showFarewell, setShowFarewell] = useState<boolean>(false);
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const currentQuestion = questionsData[currentIndex];
  const currentAnswer = answers[currentIndex];

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Poppins:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  // useEffect(() => {
  //   if (videoRef.current) {
  //     videoRef.current.play().catch(() => setVideoError(true));
  //   }

  //   if (bgVideoRef.current) {
  //     bgVideoRef.current.play().catch(() => setVideoError(true));
  //   }
  // }, [currentIndex]);

  const handleAnswerChange = (value: string) => {
    const updated = [...answers];
    updated[currentIndex] = value;
    setAnswers(updated);
  };
const handleNext = async () => {
  if(isWaiting) return;
  if (currentAnswer.trim().length < 40) {
    setShowAlert(true);
    return;
  }

  setIsWaiting(true);
  setCountdown(5);

  const success = await sendToSheet(
    currentAnswer, currentQuestion.question
  );

  if (!success) {
    setIsWaiting(false);
    alert("Failed to save answer");
    return;
  }


  let seconds = 5;

  const interval = setInterval(() => {
    seconds--;

    setCountdown(seconds);

    if (seconds <= 0) {
      clearInterval(interval);

      setIsWaiting(false);

      if (currentIndex < questionsData.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setShowFarewell(true);
      }
    }
  }, 1000);
};
  useEffect(() => {
  audioRef.current = new Audio("/BgmforFinal.mp3");
  audioRef.current.loop = true;
  audioRef.current.volume = 0.4;

  return () => {
    audioRef.current?.pause();
    audioRef.current = null;
  };
}, []);

// 🔥 START AUDIO ON FIRST REAL USER ACTION INSIDE PAGE

useEffect(() => {
  const audio = new Audio("/BgmforFinal.mp3");
  audio.loop = true;
  audio.volume = 0; // start silent
  audioRef.current = audio;

  return () => {
    audio.pause();
    audioRef.current = null;
  };
}, []);
const startAudioWithFade = async () => {
  if (started) return;

  const audio = audioRef.current;
  if (!audio) return;

  try {
    await audio.play();
    setStarted(true);

    let vol = 0;

    const fade = setInterval(() => {
      vol += 0.03;
      audio.volume = Math.min(vol, 0.4);

      if (vol >= 0.4) {
        clearInterval(fade);
      }
    }, 100);
  } catch (err) {
    console.log("Audio blocked:", err);
  }
};

  /* =========================
     FAREWELL SCREEN
  ========================= */

  if (showFarewell) {
    return (
      <PageContainer>
        <Overlay />

        <FloatingParticles color="#ffffff" />

        <MainContent>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4 }}
            style={{ textAlign: "center" }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontFamily: "'Cinzel', serif",
                fontSize: {
                  xs: "1.7rem",
                  sm: "2.2rem",
                  md: "3rem",
                },
                lineHeight: 1.5,
                textShadow: "0 0 30px rgba(255,255,255,0.4)",
                maxWidth: "800px",
                px: 2,
              }}
            >
              Thank you… for becoming part of my life story.
            </Typography>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <NextButton
              onClick={() => navigate("/birthdayreveal")}
                sx={{
                  mt: 5,
                  background:
                    "linear-gradient(135deg, rgba(155,89,182,0.35), rgba(255,77,166,0.35))",
                }}
              >
                Continue to Birthday →
              </NextButton>
            </motion.div>
          </motion.div>
        </MainContent>
      </PageContainer>
    );
  }

  if (!started) {
  return (
    <PageContainer
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{ textAlign: "center" }}
      >
        <Typography
          sx={{
            color: "#fff",
            fontSize: "2rem",
            fontFamily: "'Cinzel', serif",
            mb: 4,
          }}
        >
          Ready for your Memory Journey ❤️
        </Typography>

        <Button
          onClick={startAudioWithFade}
          sx={{
            padding: "1rem 3rem",
            borderRadius: "100px",
            color: "#fff",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.3)",
            fontSize: "1.2rem",
            backdropFilter: "blur(10px)",
          }}
        >
          Start Experience →
        </Button>
      </motion.div>
    </PageContainer>
  );
}

  return (
    <PageContainer>
      {/* Progress */}
      <ProgressText>
        {String(currentIndex + 1).padStart(2, "0")} /{" "}
        {String(questionsData.length).padStart(2, "0")}
      </ProgressText>

      {/* BG Video */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          style={{
            position: "absolute",
            inset: 0,
          }}
        >
          {!videoError ? (
            <BackgroundVideo
              ref={bgVideoRef}
              src={currentQuestion.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoError(true)}
            />
          ) : (
            <motion.div
              animate={{
                background: [
                  `radial-gradient(circle at top left, ${currentQuestion.glowColor}40, #000)`,
                  `radial-gradient(circle at bottom right, ${currentQuestion.glowColor}40, #000)`,
                  `radial-gradient(circle at top left, ${currentQuestion.glowColor}40, #000)`,
                ],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
              }}
              style={{
                position: "absolute",
                inset: 0,
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Overlay */}
      <Overlay />

      {/* Glow */}
      <motion.div
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background: `radial-gradient(circle at center, ${currentQuestion.glowColor}22 0%, transparent 60%)`,
        }}
      />

      {/* Particles */}
      <FloatingParticles color={currentQuestion.glowColor} />

      {/* Main */}
      <MainContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -40,
              scale: 0.95,
            }}
            transition={{
              duration: 0.8,
            }}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <ContentWrapper>
              {/* VIDEO CARD */}
              <VideoCard
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 0.4, 0, -0.4, 0],
                  boxShadow: [
                    `0 0 40px ${currentQuestion.glowColor}55`,
                    `0 0 70px ${currentQuestion.glowColor}88`,
                    `0 0 40px ${currentQuestion.glowColor}55`,
                  ],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                }}
              >
                {!videoError ? (
                  <PortraitVideo
                    ref={videoRef}
                    src={currentQuestion.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    onError={() => setVideoError(true)}
                  />
                ) : (
                  <motion.div
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      background: `linear-gradient(135deg, ${currentQuestion.glowColor}, #111, ${currentQuestion.glowColor})`,
                      backgroundSize: "300% 300%",
                      color: "#fff",
                      textAlign: "center",
                      padding: "2rem",
                    }}
                  >
                    Add your portrait video inside
                    <br />
                    public/videos/
                  </motion.div>
                )}

                {/* Border Glow */}
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  style={{
                    position: "absolute",
                    inset: -2,
                    borderRadius: "34px",
                    background: `linear-gradient(135deg, ${currentQuestion.glowColor}, transparent, ${currentQuestion.glowColor})`,
                    filter: "blur(12px)",
                    zIndex: -1,
                  }}
                />
              </VideoCard>

              {/* QUESTION */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  width: "100%",
                  marginTop: "2rem",
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    textAlign: "center",
                    fontFamily: "'Cinzel', serif",
                    lineHeight: 1.4,
                    px: 2,
                    textShadow: `0 0 25px ${currentQuestion.glowColor}`,
                    fontSize: {
                      xs: "1.5rem",
                      sm: "2rem",
                      md: "2.3rem",
                    },
                  }}
                >
                  {currentQuestion.question}
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.72)",
                    textAlign: "center",
                    mt: 1.5,
                    px: 2,
                    fontStyle: "italic",
                    fontSize: {
                      xs: "0.95rem",
                      sm: "1rem",
                    },
                  }}
                >
                  {currentQuestion.subtitle}
                </Typography>
              </motion.div>

              <AnimatePresence>
  {isWaiting && (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Typography
        sx={{
          textAlign: "center",
          mb: 2,
          color: currentQuestion.glowColor,
          fontWeight: 600,
          textShadow: `0 0 12px ${currentQuestion.glowColor}`,
          fontSize: {
            xs: "0.95rem",
            sm: "1rem",
          },
        }}
      >
        The next memory unlocks in {countdown} sec ✨
      </Typography>
    </motion.div>
  )}
</AnimatePresence>

              {/* INPUT */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  width: "100%",
                  marginTop: "2rem",
                }}
              >
                <InputField
                  multiline
                  rows={4}
                  placeholder="Type your answer here... (minimum 40 characters)"
                  value={currentAnswer}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                      borderColor: currentQuestion.glowColor,
                      boxShadow: `0 0 20px ${currentQuestion.glowColor}55`,
                    },
                  }}
                />

                <Typography
                  sx={{
                    mt: 1,
                    textAlign: "right",
                    color:
                      currentAnswer.length >= 40
                        ? currentQuestion.glowColor
                        : "rgba(255,255,255,0.45)",
                    fontSize: "0.85rem",
                  }}
                >
                  {currentAnswer.length} / 40 characters
                </Typography>
              </motion.div>

              {/* BUTTON */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <NextButton
                  disabled={isWaiting}
                  onClick={handleNext}
                  sx={{
                    borderColor: currentQuestion.glowColor,
                    boxShadow: `0 0 30px ${currentQuestion.glowColor}40`,
                  }}
                >
                  {currentIndex < questionsData.length - 1
                    ? "Next Memory →"
                    : "Finish →"}
                </NextButton>
              </motion.div>
            </ContentWrapper>
          </motion.div>
        </AnimatePresence>
      </MainContent>

      {/* ALERT */}
      <Snackbar
        open={showAlert}
        autoHideDuration={3500}
        onClose={() => setShowAlert(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        sx={{ mt: 7 }}
      >
        <Alert
          severity="warning"
          sx={{
            background:
              "linear-gradient(135deg, rgba(255,77,166,0.95), rgba(155,89,182,0.95))",
            color: "#fff",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 10px 40px rgba(255,77,166,0.5)",
          }}
        >
          Enter 40 Character, The Twist is here Sooniyakaari 😅
        </Alert>
      </Snackbar>
    </PageContainer>
  );
}
