import { CircularProgress, type TextFieldProps } from "@mui/material";
import Autocomplete, {
  type AutocompleteProps,
} from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import { Fragment, useId } from "react";
import { InputField } from "./input-field";

type Option = { key?: string; value: string; label: string };

type Props<T extends Option> = {
  value?: string | T | null;
  onChange?: (event: React.SyntheticEvent, value: T | null) => void;
  options: T[];
  getOptionLabel: (option: T) => string;
  renderOptionComponent: React.ComponentType<{ option: T }>;
  inputProps?: TextFieldProps;
  loading?: boolean;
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

  const {
    value,
    options,
    loading,
    renderOptionComponent: Component,
    inputProps,
    ...rest
  } = props;

  const foundOption = options?.find((o) => o.value === value) ?? null;
  const resolvedValue =
    typeof value === "string" ? foundOption : (value ?? null);

  const filterOptions = (optionValue: string, inputValue: string) => {
    return optionValue.toLowerCase().includes(inputValue.toLowerCase());
  };

  return (
    <Autocomplete
      {...rest}
      id={`autocomplete-${id}`}
      autoHighlight
      value={resolvedValue}
      options={options}
      onChange={(event, newValue) => props.onChange?.(event, newValue)}
      getOptionLabel={(o) => props.getOptionLabel(o)}
      filterOptions={(ops, { inputValue }) =>
        ops.filter(
          (o) =>
            filterOptions(o.value, inputValue) ||
            filterOptions(o.label, inputValue),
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
            input: {
              ...params.InputProps,
              endAdornment: (
                <Fragment>
                  {loading ? (
                    <CircularProgress color="inherit" size={16} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </Fragment>
              ),
            },
          }}
        />
      )}
    />
  );
}
