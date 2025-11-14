import { Tooltip, Typography, type TypographyProps } from "@mui/material";
import { useEffect, useRef, useState } from "react";

type Props = TypographyProps & {
  text: string;
  width?: number | string;
};

export default function TruncateTypography({ text, width, ...props }: Props) {
  const textRef = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (el) {
      setIsTruncated(el.scrollWidth > el.clientWidth);
    }
  }, [text, width]);

  return (
    <Tooltip arrow title={isTruncated ? text : null} placement="top">
      <Typography
        noWrap
        ref={textRef}
        {...props}
        sx={{
          maxWidth: width ? width : "100%",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          cursor: isTruncated ? "pointer" : "default",
        }}
      >
        {text}
      </Typography>
    </Tooltip>
  );
}
