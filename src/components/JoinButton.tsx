"use client";

import type { ReactNode } from "react";
import { openSignup } from "./SignupDialog";
import { btn } from "./fields";

/** Opens the early-access dialog; placement tells Big Game which button it was. */
export default function JoinButton({
  placement,
  variant = "primary",
  className = "",
  children,
}: {
  placement: string;
  variant?: keyof typeof btn;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={() => openSignup(placement)} className={`${btn[variant]} ${className}`}>
      {children}
    </button>
  );
}
