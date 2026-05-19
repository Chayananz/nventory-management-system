import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root className={cn("flex h-5 w-5 items-center justify-center rounded-md border border-[#D5D5D0] bg-white transition-colors data-[state=checked]:bg-[#1A1A1A] data-[state=checked]:border-[#1A1A1A] data-[state=checked]:text-white", className)} {...props}>
      <CheckboxPrimitive.Indicator>
        <Check className="h-3.5 w-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
