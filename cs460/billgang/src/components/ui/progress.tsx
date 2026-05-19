import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

export function Progress({ className, value = 0, ...props }: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root className={cn("relative h-2 w-full overflow-hidden rounded-full bg-[#EBEBЕ8]", className)} {...props}>
      <ProgressPrimitive.Indicator className="h-full bg-[#1A1A1A] transition-all" style={{ transform: `translateX(-${100 - Number(value)}%)` }} />
    </ProgressPrimitive.Root>
  );
}
