"use client";

import * as React from "react";
import Link from "next/link";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

export function Button({
  className,
  variant = "default",
  size = "md",
  asChild,
  ...props
}: ButtonProps) {
  const base =
    variant === "outline"
      ? "btn-cyber bg-transparent border border-muted text-foreground"
      : "btn-cyber";
  const cls = [base, sizeClasses[size], className].filter(Boolean).join(" ");

  if (asChild) {
    // Consumers will pass <Link> via asChild, we just forward className
    return (
      <span className={cls}>
        {/* Intentionally empty wrapper to carry styles when using asChild */}
        {props.children}
      </span>
    );
  }

  return <button className={cls} {...props} />;
}