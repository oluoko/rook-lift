"use client";

import { useState } from "react";
import { isValidPhoneNumber } from "libphonenumber-js";
import { Value as PhoneValue } from "react-phone-number-input";
import { PhoneInput } from "@/components/phone-input";
import { Label } from "@/components/ui/label";
import { normalizePhone } from "@/lib/utils";

interface PhoneInputWithVerificationProps {
  name?: string;
  defaultValue?: string;
  label?: string;
  error?: string;
  onChange?: (value: PhoneValue) => void;
  required?: boolean;
}

export function PhoneInputWithVerification({
  name,
  defaultValue,
  label = "Phone Number",
  error,
  onChange,
  required,
}: PhoneInputWithVerificationProps) {
  const [phone, setPhone] = useState<PhoneValue | undefined>(
    () =>
      (defaultValue
        ? (normalizePhone(defaultValue) ?? undefined)
        : undefined) as PhoneValue | undefined,
  );
  const [touched, setTouched] = useState(false);

  const invalid = touched && !!phone && !isValidPhoneNumber(phone);
  const message =
    error ??
    (invalid
      ? "Enter a valid phone number for the selected country"
      : undefined);

  function handleChange(value: PhoneValue) {
    setPhone(value || undefined);
    onChange?.(value);
  }

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="phoneNumber">{label}</Label>
      <input type="hidden" name={name} value={phone ?? ""} />
      <PhoneInput
        id="phoneNumber"
        value={phone}
        onChange={handleChange}
        onBlur={() => setTouched(true)}
        className="w-full"
        placeholder="Phone number"
        required={required}
        aria-invalid={!!message}
      />
      {message && <p className="text-red-500 text-sm">{message}</p>}
    </div>
  );
}
