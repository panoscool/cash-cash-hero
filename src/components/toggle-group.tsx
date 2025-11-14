import {
  ToggleButton,
  ToggleButtonGroup,
  type ToggleButtonGroupProps,
} from "@mui/material";

type Props = ToggleButtonGroupProps & {
  onChange: (value: string) => void;
  options: { value: string; label: string | React.ReactNode }[];
};

export function ToggleGroup({ value, onChange, options, ...props }: Props) {
  return (
    <ToggleButtonGroup
      {...props}
      fullWidth
      size="small"
      value={value}
      onChange={(_, value) => {
        if (props.exclusive && value !== null) {
          onChange(value);
        }
      }}
    >
      {options.map((option) => (
        <ToggleButton key={option.value} value={option.value}>
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
