"use client";

import Card from "@mui/material/Card";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import { styled } from "@mui/material/styles";
import Switch, { SwitchProps } from "@mui/material/Switch";

const CardSwitch = styled(Card)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  paddingInline: theme.spacing(1.5),
  paddingBlock: theme.spacing(0.25),
  backgroundColor: "transparent",
  borderColor: theme.palette.grey[700],

  "&:hover": {
    borderColor: theme.palette.grey[300],
  },
}));

interface Props extends SwitchProps {
  label: string;
  helperText?: string;
}

export function InputSwitch({ label, helperText, ...props }: Props) {
  return (
    <FormControl required={props.required} disabled={props.disabled}>
      <CardSwitch variant="outlined">
        <FormLabel htmlFor={`select-${props.name}-label`}>{label}</FormLabel>
        <Switch id={`select-${props.name}-label`} {...props} />
      </CardSwitch>
      <FormHelperText>{helperText}</FormHelperText>
    </FormControl>
  );
}
