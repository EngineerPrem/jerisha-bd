import { useEffect, useRef, useCallback, type ReactNode } from "react";

import { Box, useMediaQuery, useTheme } from "@mui/material";

import gsap from "gsap";

interface CoverflowSliderProps {
  cards: Array<{
    id: number | string;
    content: ReactNode;
  }>;

  autoPlayInterval?: number;
  
}

export const CoverflowSlider = ({
  cards,
  autoPlayInterval = 3500,
}: CoverflowSliderProps) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const indexRef = useRef(0);

  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const cardWidth = isMobile ? 220 : isTablet ? 250 : 300;

  const cardHeight = isMobile ? 180 : isTablet ? 180 : 260;

  const horizontalOffset = isMobile ? 70 : isTablet ? 150 : 260;

  const rotationAngle = isMobile ? 12 : 20;

  const totalCards = cards.length;

  /* =========================
      ANIMATE CARDS
  ========================= */

  const animateCards = useCallback(() => {
    const cardElements = gsap.utils.toArray<HTMLElement>(".coverflow-card");

    cardElements.forEach((card, i) => {
      const position = (i - indexRef.current + totalCards) % totalCards;

      const isCenter = position === 0;

      const isLeft = position === totalCards - 1;

      const isRight = position === 1;

      if (isCenter) {
        gsap.to(card, {
          x: 0,
          scale: 1,
          rotateY: 0,
          opacity: 1,
          zIndex: 30,
          duration: 0.9,
          ease: "power3.out",
        });
      } else if (isLeft) {
        gsap.to(card, {
          x: -horizontalOffset ,
          scale: 0.82,
          rotateY: rotationAngle,
          opacity: 0.5,
          zIndex: 20,
          duration: 0.9,
          ease: "power3.out",
        });
      } else if (isRight) {
        gsap.to(card, {
          x: horizontalOffset,
          scale: 0.82,
          rotateY: -rotationAngle,
          opacity: 0.5,
          zIndex: 20,
          duration: 0.9,
          ease: "power3.out",
        });
      } else {
        gsap.to(card, {
          opacity: 0,
          scale: 0.3,
          zIndex: 0,
          duration: 0.8,
        });
      }
    });
  }, [horizontalOffset, rotationAngle, totalCards]);

  /* =========================
      NEXT CARD
  ========================= */

  const nextCard = useCallback(() => {
    indexRef.current = (indexRef.current + 1) % totalCards;

    animateCards();
  }, [animateCards, totalCards]);

  /* =========================
      INIT
  ========================= */

  useEffect(() => {
    if (!sliderRef.current) return;

    animateCards();

    intervalRef.current = setInterval(() => {
      nextCard();
    }, autoPlayInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [animateCards, nextCard, autoPlayInterval]);

  return (
    <Box
      sx={{
        width: "100%",

        maxWidth: "100vw",

        overflow: "visible",

        position: "relative",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",
      }}
    >
      <Box
  ref={sliderRef}
  sx={{
    position: "relative",

    width: "100%",

    maxWidth: {
      xs: "100%",
      sm: "100%",
      md: "1400px",
      lg: "1600px",
    },

    height: {
      xs: 320,
      sm: 360,
      md: 430,
    },

    overflow: "hidden",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    perspective: "2400px",

    transformStyle: "preserve-3d",

    mx: "auto",
  }}
>
        {cards.map((card) => (
          <Box
            key={card.id}
            className="coverflow-card"
            sx={{
              position: "absolute",

              width: cardWidth,

              height: cardHeight,

              left: "50%",

              top: "50%",

              transform: "translate(-50%, -50%)",

              transformStyle: "preserve-3d",

              willChange: "transform, opacity",

              backfaceVisibility: "hidden",
            }}
          >
            {card.content}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
