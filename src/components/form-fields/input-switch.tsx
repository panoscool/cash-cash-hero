import { Box, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Switch, { type SwitchProps } from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import { useId } from "react";

const CardSwitch = styled(Card)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  paddingInline: theme.spacing(1.5),
  paddingBlock: theme.spacing(0.25),
  backgroundColor: "transparent",
  borderColor: theme.palette.grey[300],
  borderRadius: theme.shape.borderRadius,

  "&:hover": {
    borderColor: theme.palette.grey[700],
  },

  ...theme.applyStyles("dark", {
    borderColor: theme.palette.grey[700],

    "&:hover": {
      borderColor: theme.palette.grey[300],
    },
  }),
}));

interface Props extends SwitchProps {
  label: string;
  description?: string;
  error?: boolean;
  helperText?: string;
}

export function InputSwitch({
  label,
  description,
  helperText,
  error,
  ...props
}: Props) {
  const id = useId();
  const labelId = `switch-${id}-label`;

  return (
    <FormControl
      required={props.required}
      disabled={props.disabled}
      error={error}
    >
      <CardSwitch variant="outlined">
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <FormLabel htmlFor={labelId}>{label}</FormLabel>
          <Typography variant="caption" color="text.secondary">
            {description}
          </Typography>
        </Box>
        <Switch id={labelId} {...props} />
      </CardSwitch>
      <FormHelperText>{helperText}</FormHelperText>
    </FormControl>
  );
}
