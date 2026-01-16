import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-display font-bold tracking-[0.1em] ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 uppercase",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border-2 border-foreground bg-transparent text-foreground hover:border-secondary hover:text-secondary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Hipster Zone custom variants - SHARP corners, neon effects
        neonYellow: "bg-primary text-primary-foreground border-0 hover:bg-[hsl(55,100%,45%)] hover:skew-x-[-3deg] hover:shadow-[0_0_30px_hsl(60,100%,50%,0.7)]",
        neonCyan: "bg-secondary text-secondary-foreground border-0 hover:bg-secondary/80 hover:shadow-[0_0_30px_hsl(191,100%,50%,0.7)]",
        neonOutline: "border-2 border-foreground bg-transparent text-foreground hover:border-primary hover:text-primary hover:shadow-[0_0_25px_hsl(60,100%,50%,0.5)] hover:skew-x-[-2deg]",
        hero: "bg-primary text-primary-foreground text-base md:text-lg px-8 py-6 border-0 hover:bg-[hsl(55,100%,45%)] hover:skew-x-[-3deg] hover:shadow-[0_0_40px_hsl(60,100%,50%,0.8)]",
      },
      size: {
        default: "h-11 px-8 py-3",
        sm: "h-9 px-5 text-xs",
        lg: "h-12 px-10 text-base",
        xl: "h-14 px-12 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
