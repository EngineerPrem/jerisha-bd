import { Box } from "@mui/material";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CoverflowCardProps {
  borderColor: string;
  isActive: boolean;
  actionContent?: ReactNode;
}

export const CoverflowCard = ({
  borderColor,
  isActive,
  actionContent,
}: CoverflowCardProps) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        borderRadius: "28px",
        p: {
          xs: 2,
          sm: 2.5,
          md: 3,
        },
        border: `1.5px solid ${borderColor}`,
        backdropFilter: "blur(25px)",
        background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
        boxShadow: `
           0 0 20px ${borderColor},
           0 0 40px rgba(245,138,65,0.15),
           0 20px 60px rgba(0,0,0,0.45),
           inset 0 1px 0 rgba(255,255,255,0.1)
          `,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
        },
        "&:hover": {
          boxShadow: `
             0 0 30px ${borderColor},
             0 0 60px rgba(245,138,65,0.25),
             0 30px 80px rgba(0,0,0,0.5),
             inset 0 1px 0 rgba(255,255,255,0.15)
            `,
        }
      }}
    >
      {isActive && actionContent && (
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
        >
          {actionContent}
        </motion.div>
      )}
    </Box>
  );
};