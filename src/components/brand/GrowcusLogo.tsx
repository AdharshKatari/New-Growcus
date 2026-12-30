import React from "react";

interface GrowcusLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "light" | "dark" | "color";
  showText?: boolean;
}

export function GrowcusLogo({
  className = "",
  size = "md",
  variant = "color",
}: GrowcusLogoProps) {
  const heightSizes = {
    sm: "h-7",
    md: "h-9",
    lg: "h-11",
    xl: "h-14",
  };

  const src =
    variant === "light"
      ? "/brand/growcus-logo-light.png"
      : "/brand/growcus-logo.png";

  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={src}
        alt="Growcus"
        width={1001}
        height={275}
        className={`${heightSizes[size]} w-auto object-contain select-none`}
      />
    </div>
  );
}
