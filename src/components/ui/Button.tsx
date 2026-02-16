import React from "react";
import "./ui.css";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return <a {...props} className={`btn btn--${variant} ${className}`} />;
}
