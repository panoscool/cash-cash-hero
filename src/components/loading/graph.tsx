"use client";

import { styled, keyframes } from "@mui/material/styles";

// === Animation Keyframes ===
const dash = keyframes`
  from {
    stroke-dashoffset: 400;
  }
  to {
    stroke-dashoffset: 0;
  }
`;

// === Styled Components ===
const Wrapper = styled("div")(() => ({
  position: "relative",
  margin: "1rem auto 2rem",
  height: "100px",
  width: "300px",
}));

const GraphLine = styled("div")(({ theme }) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  width: "100%",
  height: "2px",
  backgroundColor: theme.palette.common.white,
  opacity: 0.7,

  ...theme.applyStyles("light", {
    backgroundColor: theme.palette.common.black,
    opacity: 0.3,
  }),
}));

const GraphPath = styled("div")(() => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  width: "100%",
  height: "100px",
  overflow: "hidden",
}));

const StyledSvg = styled("svg")(() => ({
  width: "100%",
  height: "100px",
  viewBox: "0 0 300 100",
  preserveAspectRatio: "none",
}));

const AnimatedPath = styled("path")(({ theme }) => ({
  fill: "none",
  stroke: theme.palette.info.main,
  strokeWidth: 2,
  strokeDasharray: 400,
  strokeDashoffset: 400,
  animation: `${dash} 3s linear infinite`,
}));

const Graph = () => {
  return (
    <Wrapper>
      <GraphLine />

      <GraphPath>
        <StyledSvg>
          <AnimatedPath d="M0,80 C50,70 80,30 120,50 C160,70 200,20 250,40 L250,100 L0,100 Z" />
        </StyledSvg>
      </GraphPath>
    </Wrapper>
  );
};

export default Graph;
