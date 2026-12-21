/*
 * From Uiverse.io by Satwinder04 - https://uiverse.io/Satwinder04/pink-bat-77
 * MIT License, Copyright (c) Satwinder04 (Satwinder Singh)
 */
import React from "react";
import { cn } from "@/lib/utils";

// Shared by floating inputs, textareas and selects. Use CSS colors or theme variables.
const floatingColors = {
  "--field-text": "var(--color-ink)",
  "--field-label": "color-mix(in srgb, var(--color-ink) 50%, transparent)",
  "--field-active-label": "var(--color-navy)",
} as React.CSSProperties;

const inputStyles = {
  file: cn(
    "block w-full min-w-0 cursor-pointer truncate rounded-[10px] border border-navy/20 bg-white p-0.5 pr-3 text-sm font-normal text-ink outline-none",
    "file:mr-3 file:cursor-pointer file:rounded-[10px] file:border-0 file:bg-navy file:px-4 file:py-2 file:text-sm file:font-normal file:text-white file:transition-colors sm:file:mr-5 sm:file:px-5",
    "hover:file:bg-navy/90 focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-navy/15"
  ),
  floating: "lot-float-control font-bold",
  outlined: "block w-full rounded-lg border border-[#d4d0d0] bg-transparent px-4 py-3 text-base leading-5 font-normal text-[#2d2d2d] outline-none transition-colors focus:border-[#008fc8] sm:text-sm",
  checkbox: "size-4 cursor-pointer accent-navy",
  otp: "aspect-square w-full rounded-xl border border-navy/20 bg-paper/40 text-center font-[family-name:var(--font-heading)] text-xl font-bold text-navy transition-colors focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/15",
  search: "w-full min-w-0 bg-transparent font-[family-name:var(--font-body)] text-[13px] text-ink placeholder:truncate placeholder:text-ink/50 focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden",
  subscribe: "subscribe-input-field h-full min-w-0 max-w-[170px] border-0 bg-paper pl-[15px] text-[1em] text-ink outline-none placeholder:text-navy/60",
} as const;

type InputProps = React.ComponentPropsWithRef<"input"> & {
  variant: keyof typeof inputStyles;
};

export function Input({ variant, className, ...props }: InputProps) {
  return <input {...props} className={cn(inputStyles[variant], className)} />;
}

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
    <div className={cn("lot-float-field", className)} style={floatingColors}>
      <Input
        id={id}
        value={value}
        data-filled={isFilled ? "true" : undefined}
        variant="floating"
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
    <div className={cn("lot-float-field", className)} style={floatingColors}>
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
    <div className={cn("lot-float-field", className)} style={floatingColors}>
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

function OutlinedField({
  id,
  label,
  className,
  children,
}: React.PropsWithChildren<BaseFloatingFieldProps>) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-[#3d3d3d]">
        {label}
      </label>
      {children}
    </div>
  );
}

export function OutlinedInput({ id, label, className, ...props }: FloatingInputProps) {
  return (
    <OutlinedField id={id} label={label} className={className}>
      <Input id={id} variant={props.type === "file" ? "file" : "outlined"} {...props} />
    </OutlinedField>
  );
}

export function OutlinedTextarea({ id, label, className, ...props }: FloatingTextareaProps) {
  return (
    <OutlinedField id={id} label={label} className={className}>
      <textarea id={id} className={cn(inputStyles.outlined, "resize-y")} {...props} />
    </OutlinedField>
  );
}

export default FloatingInput;
