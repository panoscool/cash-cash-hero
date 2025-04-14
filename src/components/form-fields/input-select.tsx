import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Select, { SelectProps } from "@mui/material/Select";
import { useId } from "react";

type Props = SelectProps<string> & { helperText?: string };

export function InputSelect({ label, helperText, children, ...props }: Props) {
  const id = useId();
  const labelId = `select-${id}-label`;

  return (
    <FormControl required={props.required} disabled={props.disabled}>
      <FormLabel error={props.error} id={labelId} htmlFor={`select-${id}`} sx={{ pb: 0.5 }}>
        {label}
      </FormLabel>
      <Select {...props} id={labelId} labelId={`select-${id}`}>
        {children}
      </Select>
      <FormHelperText error={props.error}>{helperText}</FormHelperText>
    </FormControl>
  );
}
