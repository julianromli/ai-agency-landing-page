import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-body text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
  {
    variants: {
      variant: {
        solid:
          "bg-white px-5 py-3 text-black shadow-[0_16px_50px_rgba(255,255,255,0.14)] hover:bg-white/90",
        glass:
          "liquid-glass px-5 py-3 text-white/90 hover:text-white hover:bg-white/[0.02]",
        "glass-strong":
          "liquid-glass-strong px-5 py-3 text-white hover:bg-white/[0.03]",
        ghost: "px-4 py-3 text-white/70 hover:text-white",
      },
      size: {
        default: "",
        sm: "px-4 py-2.5 text-xs",
        lg: "px-6 py-3.5 text-sm",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
