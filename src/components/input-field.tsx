"use client";

import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import TextField, { TextFieldProps } from "@mui/material/TextField";

export function InputField({ label, ...props }: TextFieldProps) {
  return (
    <FormControl required={props.required} disabled={props.disabled}>
      <FormLabel htmlFor={`input-${props.name}-label`}>{label}</FormLabel>
      <TextField id={`input-${props.name}-label`} {...props} />
    </FormControl>
  );
}
