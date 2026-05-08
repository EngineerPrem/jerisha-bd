import { Box } from "@mui/material";
import { motion } from "framer-motion";

export const AnimatedDivider = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        my: {
          xs: 4,
          sm: 5,
          md: 6,
        },
      }}
    >
      {/* Divider Base */}
      <Box
        sx={{
          position: "relative",
          width: {
            xs: "85%",
            sm: "70%",
            md: "60%",
          },
          height: "2px",
          overflow: "hidden",
          borderRadius: "999px",
          background: "linear-gradient(90deg, transparent, rgba(255,214,10,0.2), transparent)",
          boxShadow: `
            0 0 10px rgba(255,214,10,0.4),
            0 0 20px rgba(245,138,65,0.2),
            inset 0 0 8px rgba(255,214,10,0.15)
          `,
        }}
      >
        {/* Moving Glow */}
        <motion.div
          animate={{
            x: ["-120%", "220%"],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "35%",
            height: "100%",
            borderRadius: "999px",
            background: `
              linear-gradient(
                90deg,
                transparent,
                rgba(255,223,77,1),
                rgba(255,245,157,0.8),
                transparent
              )
            `,
            filter: "blur(2px)",
            boxShadow: `
              0 0 15px rgba(255,223,77,0.95),
              0 0 35px rgba(255,223,77,0.6),
              0 0 70px rgba(245,138,65,0.3)
            `,
          }}
        />

        {/* Secondary shimmer for depth */}
        <motion.div
          animate={{
            x: ["-120%", "220%"],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "linear",
            delay: 0.5,
          }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "25%",
            height: "100%",
            borderRadius: "999px",
            background: "linear-gradient(90deg, transparent, rgba(245,138,65,0.6), transparent)",
            filter: "blur(3px)",
            boxShadow: "0 0 10px rgba(245,138,65,0.4)",
          }}
        />
      </Box>
    </Box>
  );
};