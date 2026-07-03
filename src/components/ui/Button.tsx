import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50 disabled:pointer-events-none will-change-transform",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-gold-deep via-gold to-gold-soft text-white shadow-soft hover:shadow-[0_14px_40px_-8px_rgba(169,127,46,0.55)] hover:-translate-y-0.5",
        outline:
          "border border-gold/60 text-ink hover:bg-gold/10 hover:border-gold",
        blush:
          "bg-blush text-ink hover:bg-blush-deep hover:-translate-y-0.5 shadow-soft",
        ghost: "text-ink hover:bg-black/5",
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#1eb457] hover:-translate-y-0.5 shadow-soft",
      },
      size: {
        sm: "text-xs px-4 py-2",
        md: "text-sm px-6 py-3",
        lg: "text-base px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type BaseProps = VariantProps<typeof buttonVariants> & { className?: string };

type AsButton = BaseProps & ComponentProps<"button"> & { href?: undefined };
type AsLink = BaseProps &
  Omit<ComponentProps<typeof Link>, "className"> & { href: string };

export function Button(props: AsButton | AsLink) {
  const { variant, size, className } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in props && props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, ...rest } = props;
    void _v;
    void _s;
    void _c;
    const external = /^https?:\/\//.test(props.href);
    if (external) {
      return (
        <a
          {...(rest as ComponentProps<"a">)}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        />
      );
    }
    return <Link {...(rest as ComponentProps<typeof Link>)} className={classes} />;
  }

  const { variant: _v, size: _s, className: _c, ...rest } = props;
  void _v;
  void _s;
  void _c;
  return <button {...(rest as ComponentProps<"button">)} className={classes} />;
}

export { buttonVariants };
