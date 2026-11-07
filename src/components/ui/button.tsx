import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-fg hover:opacity-95 active:scale-[0.99] border border-transparent shadow-token',
        outline:
          'border border-line bg-surface text-ink hover:bg-ivory active:scale-[0.99]',
        secondary:
          'border border-line bg-ivory text-ink hover:bg-surface active:scale-[0.99]',
        ghost:
          'text-ink hover:bg-ivory active:scale-[0.99]',
        destructive:
          'bg-danger text-primary-fg hover:opacity-95 active:scale-[0.99] border border-transparent shadow-token',
        link:
          'text-primary underline-offset-4 hover:underline p-0 h-auto min-h-0 min-w-0',
      },
      size: {
        default: 'h-10 min-h-[44px] ps-4 pe-4 py-2 rounded-[10px]',
        sm: 'h-9 min-h-[36px] sm:min-h-[36px] ps-3 pe-3 text-xs rounded-[8px]',
        lg: 'h-12 min-h-[48px] ps-6 pe-6 text-base rounded-[10px]',
        icon: 'size-11 min-h-[44px] min-w-[44px] rounded-[10px]',
        iconSm: 'size-9 min-h-[36px] min-w-[36px] rounded-[8px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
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
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
