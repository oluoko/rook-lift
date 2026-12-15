"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState, useEffect, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CustomTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  maxLength?: number;
  showCounter?: boolean;
  counterPosition?: "top-right" | "bottom-right" | "bottom-left";
  progressBar?: boolean;
  errorMessage?: string;
  containerClassName?: string;
  labelClassName?: string;
  counterClassName?: string;
  progressBarClassName?: string;
  initialValue?: string;
  onValueChange?: (value: string, remaining: number) => void;
}

const CustomTextarea = forwardRef<HTMLTextAreaElement, CustomTextareaProps>(
  (
    {
      label,
      maxLength = 400,
      showCounter = true,
      counterPosition = "bottom-right",
      progressBar = true,
      errorMessage,
      className,
      containerClassName,
      labelClassName,
      counterClassName,
      progressBarClassName,
      initialValue = "",
      defaultValue,
      value,
      onValueChange,
      onChange,
      ...props
    },
    ref
  ) => {
    // Determine if this is a controlled component
    const isControlled = value !== undefined;

    // Get the actual text value - prioritize value, then defaultValue, then initialValue
    const getInitialTextValue = () => {
      if (isControlled && value !== undefined) return value.toString();
      if (defaultValue !== undefined) return defaultValue.toString();
      if (initialValue !== undefined) return initialValue.toString();
      return "";
    };

    const [currentLength, setCurrentLength] = useState(() => {
      return getInitialTextValue().length;
    });

    const textValue = getInitialTextValue();
    const remaining = maxLength - currentLength;
    const percentage = Math.min((currentLength / maxLength) * 100, 100);

    // Update currentLength when value changes (for controlled components)
    useEffect(() => {
      if (isControlled && value !== undefined) {
        setCurrentLength(value.toString().length);
      }
    }, [value, isControlled]);

    // Update currentLength when defaultValue changes (for uncontrolled components)
    useEffect(() => {
      if (!isControlled && defaultValue !== undefined) {
        setCurrentLength(defaultValue.toString().length);
      }
    }, [defaultValue, isControlled]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      const newLength = newValue.length;

      // Always call onChange to maintain proper React behavior
      onChange?.(e);

      // Only update internal state and call onValueChange if within limits
      if (newLength <= maxLength) {
        setCurrentLength(newLength);
        onValueChange?.(newValue, maxLength - newLength);
      }
    };

    const getProgressBarColor = () => {
      if (percentage >= 100) return "bg-red-500";
      if (percentage >= 80) return "bg-yellow-500";
      if (percentage >= 60) return "bg-orange-500";
      return "bg-green-500";
    };

    const getCounterColor = () => {
      if (remaining < 0) return "text-red-500";
      if (remaining <= maxLength * 0.2) return "text-yellow-600";
      return "text-muted-foreground";
    };

    const counterPositionClasses = {
      "top-right": "absolute top-0 right-0 -mt-6",
      "bottom-right": "text-right mt-1",
      "bottom-left": "text-left mt-1",
    };

    return (
      <div className={cn("flex flex-col relative", containerClassName)}>
        {label && (
          <div className="flex items-center justify-between">
            <Label className={cn("text-sm font-medium", labelClassName)}>
              {label}
            </Label>
            {showCounter && counterPosition === "top-right" && (
              <div
                className={cn(
                  "text-xs",
                  getCounterColor(),
                  counterPositionClasses[counterPosition],
                  counterClassName
                )}
              >
                {currentLength}/{maxLength}
              </div>
            )}
          </div>
        )}

        <div className="relative">
          <Textarea
            ref={ref}
            className={cn(
              "min-h-[80px] resize-y",
              remaining < 0 && "border-red-500 focus:border-red-500",
              className
            )}
            maxLength={maxLength}
            value={isControlled ? value : undefined}
            defaultValue={!isControlled ? textValue : undefined}
            onChange={handleChange}
            {...props}
          />

          {progressBar && (
            <div className="mt-1 mx-2">
              <div className="w-full bg-muted rounded-full h-[3px]">
                <div
                  className={cn(
                    "h-[3px] rounded-full transition-all duration-300 ease-in-out",
                    getProgressBarColor(),
                    progressBarClassName
                  )}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex-1">
            {errorMessage && (
              <p className="text-xs text-red-500">{errorMessage}</p>
            )}
          </div>

          {showCounter && counterPosition !== "top-right" && (
            <div
              className={cn(
                "text-xs flex-shrink-0 mr-2",
                getCounterColor(),
                counterPositionClasses[counterPosition],
                counterClassName
              )}
            >
              <span className="font-medium">{currentLength}</span>
              <span className="text-muted-foreground">/{maxLength}</span>
              {remaining < 50 && remaining >= 0 && (
                <span className="ml-2 text-yellow-600">({remaining} left)</span>
              )}
              {remaining < 0 && (
                <span className="ml-2 text-red-500 font-medium">
                  ({Math.abs(remaining)} over limit)
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
);

CustomTextarea.displayName = "CustomTextarea";

export default CustomTextarea;
