import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import { useId } from "react";

export function InputField({ label, ...props }: TextFieldProps) {
  const id = useId();
  const labelId = `input-${id}-label`;

  return (
    <FormControl required={props.required} disabled={props.disabled}>
      <FormLabel error={props.error} htmlFor={labelId}>
        {label}
      </FormLabel>
      <TextField
        id={labelId}
        {...props}
        slotProps={{
          ...props?.slotProps,
          htmlInput: {
            ...props?.slotProps?.htmlInput,
            autoComplete: "new-password", // disable autocomplete and autofill
          },
        }}
      />
    </FormControl>
  );
}
