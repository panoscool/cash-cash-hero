import { FormHelperText } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { DatePicker, type DatePickerProps } from "@mui/x-date-pickers";
import { useId } from "react";

type Props = DatePickerProps & {
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
};

export function InputDate({
  label,
  helperText,
  required,
  error,
  ...props
}: Props) {
  const id = useId();
  const labelId = `date-${id}-label`;

  return (
    <FormControl required={required} disabled={props.disabled}>
      <FormLabel error={error} htmlFor={labelId}>
        {label}
      </FormLabel>
      <DatePicker
        {...props}
        slotProps={{
          ...props.slotProps,
          textField: { size: "small", ...props.slotProps?.textField },
        }}
      />
      <FormHelperText error={error}>{helperText}</FormHelperText>
    </FormControl>
  );
}
