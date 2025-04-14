import Autocomplete, { AutocompleteProps } from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import { useId } from "react";
import { InputField } from "./input-field";

type Option = { key?: string; value: string; label: string };

type Props<T extends Option> = {
  value?: string | T | null;
  onChange?: (event: React.SyntheticEvent, value: T | null) => void;
  options: T[];
  getOptionLabel: (option: T) => string;
  renderOptionComponent: React.ComponentType<{ option: T }>;
  inputProps?: {
    label?: string;
    placeholder?: string;
    error?: boolean;
    helperText?: string;
  };
} & Omit<
  AutocompleteProps<T, false, boolean, false>,
  | "value"
  | "onChange"
  | "options"
  | "getOptionLabel"
  | "renderOption"
  | "renderInput"
  | "filterOptions"
>;

export function InputAutocomplete<T extends Option>(props: Props<T>) {
  const id = useId();

  const { value, options, renderOptionComponent: Component, inputProps, ...rest } = props;

  const resolvedValue =
    typeof value === "string" ? (options?.find((o) => o.value === value) ?? null) : (value ?? null);

  return (
    <Autocomplete
      {...rest}
      id={`autocomplete-${id}`}
      autoHighlight
      value={resolvedValue}
      options={options}
      onChange={(event, newValue) => {
        props.onChange?.(event, newValue);
      }}
      getOptionLabel={(option) => props.getOptionLabel(option)}
      filterOptions={(options, { inputValue }) =>
        options.filter(
          (option) =>
            option.value.toLowerCase().includes(inputValue.toLowerCase()) ||
            option.label.toLowerCase().includes(inputValue.toLowerCase())
        )
      }
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        return (
          <Box key={key} component="li" {...optionProps}>
            <Component option={option} />
          </Box>
        );
      }}
      renderInput={(params) => (
        <InputField
          {...params}
          {...inputProps}
          slotProps={{
            htmlInput: {
              ...params.inputProps,
              autoComplete: "new-password", // disable autocomplete and autofill
            },
          }}
        />
      )}
    />
  );
}
