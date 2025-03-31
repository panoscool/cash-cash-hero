import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Select, { SelectProps } from "@mui/material/Select";

type Props = SelectProps<string> & { helperText?: string };

export function InputSelect({ label, helperText, children, ...props }: Props) {
  return (
    <FormControl required={props.required} disabled={props.disabled}>
      <FormLabel
        id={`select-${props.name}-label-id`}
        htmlFor={`select-${props.name}-label`}
        sx={{ pb: 0.5 }}
      >
        {label}
      </FormLabel>
      <Select {...props} id={`select-${props.name}-label`} labelId={`select-${props.name}-label`}>
        {children}
      </Select>
      <FormHelperText error={props.error}>{helperText}</FormHelperText>
    </FormControl>
  );
}
