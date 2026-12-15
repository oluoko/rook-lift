"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  AlertCircle,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function validatePassword(
  password: string,
  username?: string,
  email?: string,
): {
  isValid: boolean;
  errors: string[];
  strength: "very-weak" | "weak" | "medium" | "strong" | "very-strong";
  score: number;
} {
  const errors: string[] = [];
  let score = 0;

  if (password.length === 0) {
    return {
      isValid: false,
      errors: ["Password is required"],
      strength: "very-weak",
      score: 0,
    };
  }

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  } else if (password.length >= 8) {
    score += 1;
  }

  if (password.length >= 12) {
    score += 1;
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  } else {
    score += 1;
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  } else {
    score += 1;
  }

  if (!/\d/.test(password)) {
    errors.push("Password must contain at least one number");
  } else {
    score += 1;
  }

  if (!/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
    errors.push(
      "Password must contain at least one special character (!@#$%^&* etc.)",
    );
  } else {
    score += 1;
  }

  const commonPasswords = [
    "password",
    "password123",
    "123456789",
    "qwerty123",
    "abc123",
    "admin",
    "user",
    "test",
    "welcome",
    "login",
    "passw0rd",
    "p@ssw0rd",
  ];

  if (
    commonPasswords.some((common) =>
      password.toLowerCase().includes(common.toLowerCase()),
    )
  ) {
    errors.push("Password cannot contain common patterns");
  } else if (password.length >= 8) {
    score += 0.5;
  }

  if (/(.)\1{2,}/.test(password)) {
    errors.push("Password cannot contain repeated characters (aaa, 111)");
  } else {
    score += 0.5;
  }

  const keyboardPatterns = ["qwerty", "asdf", "zxcv", "1234", "abcd"];
  if (
    keyboardPatterns.some((pattern) => password.toLowerCase().includes(pattern))
  ) {
    errors.push("Password cannot contain keyboard patterns");
  } else {
    score += 0.5;
  }

  if (username && password.toLowerCase().includes(username.toLowerCase())) {
    errors.push("Password cannot contain your username");
  }

  if (
    email &&
    password.toLowerCase().includes(email.split("@")[0].toLowerCase())
  ) {
    errors.push("Password cannot contain your email");
  }

  let strength: "very-weak" | "weak" | "medium" | "strong" | "very-strong";
  if (score <= 2) strength = "very-weak";
  else if (score <= 3) strength = "weak";
  else if (score <= 5) strength = "medium";
  else if (score <= 7) strength = "strong";
  else strength = "very-strong";

  return {
    isValid: errors.length === 0,
    errors,
    strength,
    score,
  };
}

interface PasswordInputProps {
  id: string;
  name: string;
  label: string;
  showLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  showValidation?: boolean;
  username?: string;
  email?: string;
  placeholder?: string;
  required?: boolean;
}

export function PasswordInput({
  id,
  name,
  label,
  showLabel = true,
  value,
  onChange,
  disabled = false,
  showValidation = true,
  username,
  email,
  placeholder,
  required = true,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [hasBeenFocused, setHasBeenFocused] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const validation = validatePassword(value, username, email);
  const showErrors = showValidation && hasBeenFocused && value.length > 0;

  const showRequirements =
    showValidation &&
    !isDismissed &&
    (isFocused || (value.length > 0 && !validation.isValid));

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case "very-weak":
        return "bg-red-500";
      case "weak":
        return "bg-red-400";
      case "medium":
        return "bg-yellow-500";
      case "strong":
        return "bg-green-400";
      case "very-strong":
        return "bg-green-500";
      default:
        return "bg-gray-300";
    }
  };

  const getStrengthWidth = (strength: string) => {
    switch (strength) {
      case "very-weak":
        return "w-[20%]";
      case "weak":
        return "w-[40%]";
      case "medium":
        return "w-[60%]";
      case "strong":
        return "w-[80%]";
      case "very-strong":
        return "w-full";
      default:
        return "w-0";
    }
  };

  return (
    <div className="space-y-2 w-full relative">
      {showLabel && (
        <Label htmlFor={id}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}

      <div className="relative w-full">
        <Input
          type={showPassword ? "text" : "password"}
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            setIsDismissed(false);
            onChange(e.target.value);
          }}
          onFocus={() => {
            setIsDismissed(false);
            setIsFocused(true);
            setHasBeenFocused(true);
          }}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          className={cn(
            showErrors &&
              !validation.isValid &&
              "border-red-500 focus:ring-red-500",
            showErrors &&
              validation.isValid &&
              "border-green-500 focus:ring-green-500",
          )}
          required={required}
        />
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          onClick={() => setShowPassword(!showPassword)}
          tabIndex={-1}
        >
          {showPassword ? (
            <EyeOff className="size-5" />
          ) : (
            <Eye className="size-5" />
          )}
        </button>
      </div>

      {showValidation && value.length > 0 && (
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-1 dark:bg-gray-700">
            <div
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                getStrengthColor(validation.strength),
                getStrengthWidth(validation.strength),
              )}
            />
          </div>
          <span
            className={cn(
              "text-xs font-medium capitalize min-w-16",
              validation.strength === "very-weak" && "text-red-500",
              validation.strength === "weak" && "text-red-400",
              validation.strength === "medium" && "text-yellow-500",
              validation.strength === "strong" && "text-green-400",
              validation.strength === "very-strong" && "text-green-500",
            )}
          >
            {validation.strength.replace("-", " ")}
          </span>
        </div>
      )}

      {showErrors && validation.errors.length > 0 && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <XCircle className="size-3 flex-shrink-0" />
          {validation.errors[0]}
        </p>
      )}

      {showRequirements && (
        <div
          onMouseDown={(e) => e.preventDefault()}
          className="absolute top-full left-0 right-0 z-50 mt-2 p-4 bg-card border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg backdrop-blur-sm"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <AlertCircle className="size-4" />
                Password Requirements
              </h4>
              <button
                type="button"
                onClick={() => setIsDismissed(true)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close requirements"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid gap-2">
              <PasswordRequirement
                met={value.length >= 8}
                text="At least 8 characters long"
              />
              <PasswordRequirement
                met={/[A-Z]/.test(value)}
                text="One uppercase letter"
              />
              <PasswordRequirement
                met={/[a-z]/.test(value)}
                text="One lowercase letter"
              />
              <PasswordRequirement met={/\d/.test(value)} text="One number" />
              <PasswordRequirement
                met={/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(value)}
                text="One special character"
              />
              <PasswordRequirement
                met={!/(.)\1{2,}/.test(value)}
                text="No repeated characters"
              />
            </div>

            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Strength:</span>
                <span
                  className={cn(
                    "text-sm font-semibold capitalize",
                    validation.strength === "very-weak" && "text-red-500",
                    validation.strength === "weak" && "text-red-400",
                    validation.strength === "medium" && "text-yellow-500",
                    validation.strength === "strong" && "text-green-400",
                    validation.strength === "very-strong" && "text-green-500",
                  )}
                >
                  {validation.strength.replace("-", " ")}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-[3px] dark:bg-gray-700">
                <div
                  className={cn(
                    "h-[3px] rounded-full transition-all duration-300",
                    getStrengthColor(validation.strength),
                    getStrengthWidth(validation.strength),
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface PasswordRequirementProps {
  met: boolean;
  text: string;
}

function PasswordRequirement({ met, text }: PasswordRequirementProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 text-sm transition-colors duration-200",
        met
          ? "text-green-600 dark:text-green-400"
          : "text-gray-500 dark:text-gray-400",
      )}
    >
      {met ? (
        <CheckCircle className="size-3 text-green-600 dark:text-green-400 flex-shrink-0" />
      ) : (
        <div className="size-3 rounded-full border border-gray-300 dark:border-gray-600 flex-shrink-0" />
      )}
      <span className={met ? "line-through opacity-75" : ""}>{text}</span>
    </div>
  );
}

interface ConfirmPasswordInputProps {
  id: string;
  name: string;
  label: string;
  value: string;
  originalPassword: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  showLabel?: boolean;
  required?: boolean;
}

export function ConfirmPasswordInput({
  id,
  name,
  label,
  showLabel = true,
  value,
  originalPassword,
  onChange,
  disabled = false,
  placeholder,
  required = true,
}: ConfirmPasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [hasBeenFocused, setHasBeenFocused] = useState(false);

  const passwordsMatch = value === originalPassword;
  const showValidation = hasBeenFocused && value.length > 0;

  return (
    <div className="space-y-2 w-full">
      {showLabel && (
        <Label htmlFor={id}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <div className="relative w-full">
        <Input
          type={showPassword ? "text" : "password"}
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setHasBeenFocused(true)}
          disabled={disabled}
          className={cn(
            showValidation &&
              !passwordsMatch &&
              "border-red-500 focus:ring-red-500",
            showValidation &&
              passwordsMatch &&
              originalPassword.length > 0 &&
              "border-green-500 focus:ring-green-500",
          )}
          required={required}
        />
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          onClick={() => setShowPassword(!showPassword)}
          tabIndex={-1}
        >
          {showPassword ? (
            <EyeOff className="size-5" />
          ) : (
            <Eye className="size-5" />
          )}
        </button>
      </div>

      {showValidation && originalPassword.length > 0 && (
        <div className="flex items-center gap-1">
          {passwordsMatch ? (
            <>
              <CheckCircle className="size-4 text-green-600" />
              <span className="text-sm text-green-600">Passwords match</span>
            </>
          ) : (
            <>
              <XCircle className="size-4 text-red-500" />
              <span className="text-sm text-red-500">
                Passwords do not match
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}

interface PasswordFieldsProps {
  password: string;
  confirmPassword: string;
  onPasswordChange: (password: string) => void;
  onConfirmPasswordChange: (confirmPassword: string) => void;
  disabled?: boolean;
  username?: string;
  email?: string;
  showValidation?: boolean;
  showLabel?: boolean;
}

export function PasswordFields({
  password,
  confirmPassword,
  onPasswordChange,
  onConfirmPasswordChange,
  disabled = false,
  username,
  email,
  showValidation = true,
  showLabel = true,
}: PasswordFieldsProps) {
  return (
    <div className="space-y-4">
      <PasswordInput
        id="password"
        name="password"
        label="Password"
        value={password}
        onChange={onPasswordChange}
        disabled={disabled}
        username={username}
        email={email}
        showValidation={showValidation}
        showLabel={showLabel}
        placeholder="Enter your password"
      />

      <ConfirmPasswordInput
        id="confirm-password"
        name="confirm-password"
        label="Confirm Password"
        showLabel={showLabel}
        value={confirmPassword}
        originalPassword={password}
        onChange={onConfirmPasswordChange}
        disabled={disabled}
        placeholder="Confirm your password"
      />
    </div>
  );
}

export function usePasswordValidation(username?: string, email?: string) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordValidation = validatePassword(password, username, email);
  const passwordsMatch = password === confirmPassword;
  const isValid =
    passwordValidation.isValid && passwordsMatch && password.length > 0;

  const getValidationError = (): string | null => {
    if (password.length === 0) return "Password is required";
    if (!passwordValidation.isValid) return passwordValidation.errors[0];
    if (!passwordsMatch && confirmPassword.length > 0)
      return "Passwords do not match";
    return null;
  };

  return {
    password,
    confirmPassword,
    setPassword,
    setConfirmPassword,
    isValid,
    passwordValidation,
    passwordsMatch,
    validationError: getValidationError(),
  };
}
