import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 interactive",
  {
    variants: {
      variant: {
        default:
          "bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]",
        primary:
          "bg-accent text-bg-primary hover:bg-accent-secondary shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)]",
        outline:
          "border border-white/20 bg-transparent hover:bg-white/10 hover:border-white/40 text-white",
        ghost: "hover:bg-white/10 hover:text-white text-text-secondary",
        glass:
          "glass-card hover:bg-white/10 hover:border-white/30 text-white hover:shadow-[0_0_15px_rgba(0,229,255,0.3)]",
        link: "text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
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
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, isLoading, leftIcon, rightIcon, children, ...props },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }), "group relative overflow-hidden")}
        ref={ref}
        disabled={isLoading || props.disabled}
        data-cursor="hover"
        {...props}
      >
        {/* Ripple effect base (CSS animated on click) */}
        
        {/* Glow hover effect for primary/default */}
        {(variant === "primary" || variant === "default") && (
          <span className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-[lightSweep_1.5s_ease-in-out_infinite]" />
        )}

        <span className="relative z-10 flex items-center gap-2">
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          {!isLoading && leftIcon && <span className="group-hover:-translate-x-1 transition-transform">{leftIcon}</span>}
          {children}
          {!isLoading && rightIcon && <span className="group-hover:translate-x-1 transition-transform">{rightIcon}</span>}
        </span>
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
