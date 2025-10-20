import { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import tailwindCMerge from "@/app/components/utils";

const buttonVariants = cva(
  "inline-flex items-center rounded-md  duration-200",
  {
    variants: {
      variant: {
        primary: "bg-indigo-300 text-white dark:bg-primary dark:text-white",
        outline:
          "bg-transparent text-black dark:text-white border border-gray-300",
        destructive: "bg-red-600 text-black dark:bg-red-800 dark:text-white  ",
      },
      fullWidth: {
        true: "w-full justify-center",
      },
      size: {
        xs: "px-2 text-xs h-6",
        sm: "px-6 text-sm h-8",
        base: "px-4 text-base h-10",
        lg: "px-6 text-lg h-12",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "base",
    },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

const Button = ({
  children,
  className,
  variant,
  size,
  fullWidth,
  ...rest
}: ButtonProps) => {
  return (
    <button
      className={tailwindCMerge(
        buttonVariants({ variant, size, fullWidth }),
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
