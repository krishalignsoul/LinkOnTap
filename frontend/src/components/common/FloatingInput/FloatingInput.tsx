/*
 * From Uiverse.io by Satwinder04 - https://uiverse.io/Satwinder04/pink-bat-77
 * MIT License, Copyright (c) Satwinder04 (Satwinder Singh)
 */
import React from "react";
import { cn } from "@/lib/utils";

interface BaseFloatingFieldProps {
  id: string;
  label: string;
  className?: string;
}

export type FloatingInputProps = BaseFloatingFieldProps &
  React.InputHTMLAttributes<HTMLInputElement>;

export function FloatingInput({
  id,
  label,
  value,
  className,
  ...props
}: FloatingInputProps) {
  const isFilled = typeof value === "string" && value.length > 0;
  return (
    <div className={cn("lot-float-field", className)}>
      <input
        id={id}
        value={value}
        data-filled={isFilled ? "true" : undefined}
        className="lot-float-control"
        {...props}
      />
      <label htmlFor={id} className="lot-float-label">
        {label}
      </label>
      <div className="lot-float-underline" aria-hidden="true" />
    </div>
  );
}

export type FloatingTextareaProps = BaseFloatingFieldProps &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function FloatingTextarea({
  id,
  label,
  value,
  className,
  ...props
}: FloatingTextareaProps) {
  const isFilled = typeof value === "string" && value.length > 0;
  return (
    <div className={cn("lot-float-field", className)}>
      <textarea
        id={id}
        value={value}
        data-filled={isFilled ? "true" : undefined}
        className="lot-float-control resize-none"
        {...props}
      />
      <label htmlFor={id} className="lot-float-label">
        {label}
      </label>
      <div className="lot-float-underline" aria-hidden="true" />
    </div>
  );
}

export type FloatingSelectProps = BaseFloatingFieldProps &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: readonly string[];
  };

export function FloatingSelect({
  id,
  label,
  value,
  options,
  className,
  ...props
}: FloatingSelectProps) {
  const isFilled = typeof value === "string" && value.length > 0;
  return (
    <div className={cn("lot-float-field", className)}>
      <select
        id={id}
        value={value}
        data-filled={isFilled ? "true" : undefined}
        className="lot-float-control cursor-pointer"
        {...props}
      >
        <option value="" disabled hidden />
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <label htmlFor={id} className="lot-float-label">
        {label}
      </label>
      <div className="lot-float-underline" aria-hidden="true" />
    </div>
  );
}

export default FloatingInput;
