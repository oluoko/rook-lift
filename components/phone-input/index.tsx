"use client";

import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import en from "react-phone-number-input/locale/en";
import { ChevronsUpDown } from "lucide-react";
import { ComponentProps, ElementRef, forwardRef, ForwardRefExoticComponent } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type PhoneInputProps = Omit<ComponentProps<"input">, "onChange" | "value" | "ref"> &
  Omit<RPNInput.Props<typeof RPNInput.default>, "onChange"> & {
    onChange?: (value: RPNInput.Value) => void;
  };

type CountrySelectProps = {
  value?: RPNInput.Country;
  onChange: (value?: RPNInput.Country) => void;
  options: { value?: RPNInput.Country; label: string; divider?: boolean }[];
  disabled?: boolean;
  readOnly?: boolean;
};

const PhoneInput: ForwardRefExoticComponent<PhoneInputProps> = forwardRef<
  ElementRef<typeof RPNInput.default>,
  PhoneInputProps
>(({ className, onChange, ...props }, ref) => (
  <RPNInput.default
    ref={ref}
    className={cn("flex", className)}
    flagComponent={FlagComponent}
    countrySelectComponent={CountrySelect}
    inputComponent={InputComponent}
    labels={en}
    countryOptionsOrder={["KE", "|", "..."]}
    defaultCountry="KE"
    international
    smartCaret={false}
    onChange={(value) => onChange?.(value || ("" as RPNInput.Value))}
    {...props}
  />
));
PhoneInput.displayName = "PhoneInput";

const InputComponent = forwardRef<HTMLInputElement, ComponentProps<"input">>(({ className, ...props }, ref) => (
  <Input
    className={cn(
      "rounded-e-lg rounded-s-none border-l-0 h-[48px] md:h-[55px] text-lg focus-visible:ring-0 focus-visible:ring-offset-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
InputComponent.displayName = "InputComponent";

function CountrySelect({ value, onChange, options, disabled, readOnly }: CountrySelectProps) {
  return (
    <div className="relative flex h-[48px] md:h-[55px] items-center gap-2 rounded-s-lg border border-r-0 bg-accent/50 px-3 focus-within:ring-2 focus-within:ring-ring">
      {value ? <FlagComponent country={value} countryName={en[value]} /> : <span className="h-4 w-6" />}
      <ChevronsUpDown className="size-4 opacity-50" aria-hidden />
      <select
        aria-label="Country"
        className="absolute inset-0 w-full cursor-pointer opacity-0"
        value={value ?? ""}
        disabled={disabled || readOnly}
        onChange={(event) => onChange((event.target.value || undefined) as RPNInput.Country | undefined)}
      >
        {options
          .filter((option) => !option.divider)
          .map((option) => (
            <option key={option.value ?? "none"} value={option.value ?? ""}>
              {option.value ? `${option.label} +${RPNInput.getCountryCallingCode(option.value)}` : option.label}
            </option>
          ))}
      </select>
    </div>
  );
}

function FlagComponent({ country, countryName }: RPNInput.FlagProps) {
  const Flag = flags[country];

  return (
    <span className="flex justify-center items-center h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg]:size-full">
      {Flag && <Flag title={countryName} />}
    </span>
  );
}

export { PhoneInput };
