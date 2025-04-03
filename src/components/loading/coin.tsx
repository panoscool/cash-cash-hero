"use client";

import { styled, keyframes } from "@mui/material/styles";
import React from "react";

type Props = {
  symbol: string;
  position: React.CSSProperties;
  delay: number;
};

// === Keyframe Animations ===
const floating = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const slide = keyframes`
  0% {
    transform: translateX(-80px);
  }
  50% {
    transform: translateX(80px);
  }
  100% {
    transform: translateX(-80px);
  }
`;

const CoinWrapper = styled("div", {
  shouldForwardProp: (prop) => prop !== "delay" && prop !== "position",
})<{ delay: number; position: React.CSSProperties }>(({ delay, position }) => ({
  width: "60px",
  height: "60px",
  background: "linear-gradient(135deg, #ffd700, #ffaa00)",
  borderRadius: "50%",
  position: "absolute",
  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  color: "white",
  fontSize: "1.2rem",
  animation: `${floating} 4s infinite, ${slide} 3s infinite`,
  animationDelay: `${delay}s`,
  ...position, // ⬅️ spreads dynamic position styles like top/left/right
}));

const Coin = ({ symbol, position, delay }: Props) => {
  return (
    <CoinWrapper position={position} delay={delay}>
      {symbol}
    </CoinWrapper>
  );
};

export default Coin;
