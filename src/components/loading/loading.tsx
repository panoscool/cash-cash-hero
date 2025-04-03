"use client";

import Coin from "@/components/loading/coin";
import Graph from "@/components/loading/graph";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useEffect, useState } from "react";

const Wrapper = styled(Box)(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: 9999,
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#fff",
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    backdropFilter: "blur(10px)",
  }),
}));

const CoinsWrapper = styled(Box)(({}) => ({
  position: "absolute",
  top: "-32px",
  width: "300px",
  height: "120px",
}));

const Content = styled(Box)(({}) => ({
  position: "relative",
}));

const Loading = () => {
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);

  const loadingMessages = [
    "Getting groups...",
    "Getting categories...",
    "Syncing your data...",
    "Almost ready...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [loadingMessages.length]);

  return (
    <Wrapper>
      <Content>
        <Graph />

        <CoinsWrapper>
          <Coin symbol="$" position={{ left: "20%", top: "40%" }} delay={0} />
          <Coin symbol="€" position={{ left: "50%", top: "30%" }} delay={0.5} />
          <Coin symbol="£" position={{ left: "70%", top: "45%" }} delay={1} />
        </CoinsWrapper>
      </Content>

      <Typography>{loadingMessages[loadingMessageIndex]}</Typography>
    </Wrapper>
  );
};

export default Loading;
