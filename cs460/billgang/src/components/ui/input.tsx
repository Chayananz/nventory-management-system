import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn("flex h-11 w-full rounded-xl border border-[#E5E5E0] bg-white px-4 py-2 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#BBBBBB] focus:border-[#1A1A1A] focus:ring-2 focus:ring-[#1A1A1A]/10", className)}
    {...props}
  />
));
Input.displayName = "Input";
