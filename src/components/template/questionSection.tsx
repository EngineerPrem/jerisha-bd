import React, { useState } from "react";

import { Box, Typography, TextField, Button } from "@mui/material";

import { motion, AnimatePresence } from "framer-motion";

import { useNavigate } from "react-router-dom";

const questions = [
  {
    question: "Describe our bond",
    placeholder: "Please don’t say toxic 😭",
    video: "/One leg walking.mp4",
  },
  {
    question: "One message for our future selves",
    placeholder: "Hopefully we’re still mentally unstable together 😂",
    video: "/Sales.mp4",
  },
  {
    question: "What’s one thing you hate about me?",
    placeholder: "Choose wisely… our friendship depends on this 👀",
    video: "/Monkey Dance.mp4",
  },
  {
    question: "What’s one thing you love about me?",
    placeholder: "Careful… I might cry 😌",
    video: "/Lungi Dance.mp4",
  },
  {
    question: "What makes our friendship special?",
    placeholder: "Besides our daily nonsense 😂",
    video: "/House arrest.mp4",
  },
  {
    question: "What was your first impression of me?",
    placeholder: "This might hurt my feelings 😭",
    video: "/Monkey Style.mp4",
  },
];

export const CinematicQuestions = (): React.ReactElement => {
  const navigate = useNavigate();

  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");

  const [finalAnswer, setFinalAnswer] = useState<"yes" | "no" | null>(null);

  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const [showNoMessage, setShowNoMessage] = useState(false);

  const [showBlink, setShowBlink] = useState(false);

  const sendToSheet = async (question: string, answer: string) => {
  try {
    await fetch("https://script.google.com/macros/s/AKfycbyO-OyhSaGVer8RRvi61YR3YO01UkkSMBETmAFUuo2DDskXXWiDh3-ooKqjcdtwQQaK/exec", {
      method: "POST",
      
      body: JSON.stringify({
        question,
        answer,
      }),
    });
  } catch (err) {
    console.error("Error saving to sheet:", err);
  }
};

  const isEven = current % 2 === 0;

  /* =========================
      NEXT QUESTION
  ========================= */
 const nextQuestion = async () => {
  if (answer.trim().length < 10) {
    alert("Please enter at least 10 characters ✍️");
    return;
  }

  // 👉 SAVE TO GOOGLE SHEET
  await sendToSheet(
    questions[current].question,
    answer
  );

  setAnswer("");
  setCurrent((prev) => prev + 1);
};

  /* =========================
      YES FLOW
  ========================= */
  const handleYes = () => {
    setFinalAnswer("yes");

    setShowAnalysis(true);

    setTimeout(() => {
      setShowAnalysis(false);
      setShowError(true);
    }, 1800);

    setTimeout(() => {
      setShowError(false);
      setShowRecovery(true);
    }, 3600);
  };

  /* =========================
      NO FLOW (FIXED - 3 sec)
  ========================= */
  const handleNo = () => {
    setFinalAnswer("no");
    setShowNoMessage(true);

    setTimeout(() => {
      navigate("/why-you-matter");
    }, 3000);
  };

  /* =========================
      YES FIX + BLINK + NAV
  ========================= */
  const fixAnswer = () => {
    setShowRecovery(false);

    setShowBlink(true);

    setTimeout(() => {
      setShowBlink(false);
      navigate("/why-you-matter");
    }, 900);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          finalAnswer === "no"
            ? "radial-gradient(circle at center, #2b1904 0%, #050816 60%, #000 100%)"
            : "radial-gradient(circle at center, #1a1206 0%, #050816 60%, #000 100%)",
        transition: "background 1.5s ease",
        px: { xs: 1.5, sm: 2, md: 6 },
        py: { xs: 4, md: 2 },
      }}
    >
      {/* BLINK SCREEN */}
      {showBlink && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background:
              "radial-gradient(circle, #fff 0%, #F58A41 40%, #000 100%)",
          }}
        />
      )}

      {/* GLOW */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 320, md: 500 },
          height: { xs: 320, md: 500 },
          borderRadius: "50%",
          background:
            finalAnswer === "no"
              ? "radial-gradient(circle, rgba(255,190,70,0.25), transparent 70%)"
              : "radial-gradient(circle, rgba(245,138,65,0.18), transparent 70%)",
          filter: "blur(120px)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 0,
        }}
      />

      <AnimatePresence mode="wait">
        {/* =========================
            QUESTIONS
        ========================= */}
        {current < questions.length && (
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            style={{ width: "100%", position: "relative", zIndex: 2 }}
          >
            <Box
              sx={{
                maxWidth: "1300px",
                mx: "auto",
                display: "flex",
                flexDirection: {
                  xs: "column",
                  md: isEven ? "row" : "row-reverse",
                },
                alignItems: "center",
                justifyContent: "center",
                gap: { xs: 4, md: 7 },
              }}
            >
              {/* VIDEO */}
              <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 340,
                    aspectRatio: "9 / 16",
                    borderRadius: "30px",
                    overflow: "hidden",
                    border: "2px solid rgba(245,138,65,0.4)",
                    boxShadow: "0 0 30px rgba(245,138,65,0.25), 0 0 60px rgba(245,138,65,0.1)",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.4s ease",
                    "&:hover": {
                      boxShadow: "0 0 40px rgba(245,138,65,0.4), 0 0 80px rgba(245,138,65,0.15)",
                      border: "2px solid rgba(245,138,65,0.6)",
                    }
                  }}
                >
                  <video
                    src={questions[current].video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              </Box>

              {/* CONTENT */}
              <Box sx={{ flex: 1, maxWidth: 560 }}>
                <Typography
                  sx={{
                    color: "#FFD60A",
                    fontSize: {
                      xs: "1.5rem",
                      sm: "1.8rem",
                      md: "2.3rem",
                    },
                    fontWeight: 900,
                    textShadow: "0 0 25px rgba(255,214,10,0.4), 0 0 15px rgba(245,138,65,0.2)",
                    lineHeight: 1.3,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {questions[current].question}
                </Typography>

                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder={questions[current].placeholder}
                  sx={{
                    mt: 3,
                    "& .MuiOutlinedInput-root": {
                      color: "#fff",
                      backdropFilter: "blur(12px)",
                      backgroundColor: "rgba(255,255,255,0.03)",
                      "& fieldset": {
                        borderColor: "rgba(245,138,65,0.4)",
                        borderWidth: "1.5px",
                      },
                      "&:hover fieldset": {
                        borderColor: "rgba(245,138,65,0.6)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#FFD60A",
                        boxShadow: "0 0 20px rgba(255,214,10,0.3)",
                      },
                    },
                    "& .MuiInputBase-input": {
                      color: "#fff",
                      fontSize: {
                        xs: "0.95rem",
                        md: "1rem",
                      },
                    },
                    "& .MuiInputBase-input::placeholder": {
                      color: "rgba(255,255,255,0.45)",
                      opacity: 1,
                    },
                  }}
                />

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Button
                    onClick={nextQuestion}
                    disabled={!answer.trim()}
                    sx={{
                      mt: 3,
                      px: { xs: 4, md: 6 },
                      py: 1.3,
                      borderRadius: "50px",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "1rem",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      border: "1.5px solid rgba(245,138,65,0.7)",
                      background: "linear-gradient(135deg, rgba(245,138,65,0.18), rgba(255,214,10,0.08))",
                      backdropFilter: "blur(14px)",
                      boxShadow: "0 0 25px rgba(245,138,65,0.25)",
                      transition: "all 0.4s ease",
                      "&:hover:not(:disabled)": {
                        background: "linear-gradient(135deg, rgba(245,138,65,0.28), rgba(255,214,10,0.15))",
                        boxShadow: "0 0 40px rgba(245,138,65,0.4), 0 0 80px rgba(245,138,65,0.15)",
                        border: "1.5px solid rgba(255,214,10,0.8)",
                      },
                      "&:disabled": {
                        opacity: 0.4,
                        cursor: "not-allowed",
                      },
                    }}
                  >
                    Continue
                  </Button>
                </motion.div>
              </Box>
            </Box>
          </motion.div>
        )}

        {/* =========================
            FINAL SCREEN
        ========================= */}
        {current === questions.length && (
          <motion.div style={{ width: "100%", textAlign: "center", zIndex: 2 }}>
            <Typography
              sx={{
                color: "#fff",
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.3rem",
                  md: "3.2rem",
                },
                fontWeight: 900,
                textShadow: "0 0 40px rgba(245,138,65,0.35)",
                lineHeight: 1.2,
              }}
            >
              Is there any chance our bond breaks?
            </Typography>

            {!finalAnswer && (
              <Box
                sx={{
                  mt: 4,
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                }}
              >
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Button
                  onClick={handleYes}
                  sx={{
                    px: { xs: 5, md: 8 },
                    py: 1.5,
                    borderRadius: "50px",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "1rem",
                    border: "1.5px solid rgba(245,100,65,0.7)",
                    background: "linear-gradient(135deg, rgba(245,100,65,0.2), rgba(220,50,50,0.1))",
                    backdropFilter: "blur(14px)",
                    boxShadow: "0 0 25px rgba(245,100,65,0.25)",
                    transition: "all 0.4s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, rgba(245,100,65,0.3), rgba(220,50,50,0.15))",
                      boxShadow: "0 0 40px rgba(245,100,65,0.45)",
                      border: "1.5px solid rgba(255,100,80,0.8)",
                    }
                  }}
                >
                  Yes 😭
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Button
                  onClick={handleNo}
                  sx={{
                    px: { xs: 5, md: 8 },
                    py: 1.5,
                    borderRadius: "50px",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "1rem",
                    border: "1.5px solid rgba(255,214,10,0.7)",
                    background: "linear-gradient(135deg, rgba(255,214,10,0.2), rgba(76,175,80,0.1))",
                    backdropFilter: "blur(14px)",
                    boxShadow: "0 0 25px rgba(255,214,10,0.25)",
                    transition: "all 0.4s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, rgba(255,214,10,0.3), rgba(76,175,80,0.15))",
                      boxShadow: "0 0 40px rgba(255,214,10,0.45)",
                      border: "1.5px solid rgba(255,235,59,0.8)",
                    }
                  }}
                >
                  No ❤️
                </Button>
              </motion.div>
              </Box>
            )}

            {/* YES FLOW */}
            {showAnalysis && (
              <Typography sx={{ mt: 4 }}>Analyzing...</Typography>
            )}

            {showError && (
              <Typography sx={{ mt: 4, color: "red" }}>
                ERROR ❌ This answer feels illegal
              </Typography>
            )}

            {showRecovery && (
              <Box sx={{ mt: 4 }}>
                <Typography sx={{ color: "#fff" }}>
                  I still hope we stay together ❤️
                </Typography>

                <Button onClick={fixAnswer} sx={{ mt: 3 }}>
                  Fix My Answer
                </Button>
              </Box>
            )}

            {/* NO FLOW */}
            {showNoMessage && (
              <Typography sx={{ mt: 4, color: "#F5C16C" }}>
                Friendship is unbreakable ✨
              </Typography>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};
