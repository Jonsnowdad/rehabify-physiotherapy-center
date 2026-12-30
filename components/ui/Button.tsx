import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "onDark" | "onDarkOutline";
type ButtonSize = "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-paper hover:bg-deep-forest border border-forest shadow-xs",
  secondary:
    "bg-paper text-forest hover:bg-pale-sage border border-forest/30",
  ghost:
    "bg-transparent text-forest hover:bg-pale-sage/70 border border-transparent",
  onDark:
    "bg-ivory text-deep-forest hover:bg-paper border border-ivory",
  onDarkOutline:
    "bg-transparent text-ivory hover:bg-ivory/10 border border-sage/50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-5 py-2.5 text-sm",
  lg: "min-h-[48px] px-6 py-3 text-base",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-[background-color,border-color,color,transform] duration-150 motion-safe:active:scale-[0.985] cursor-pointer no-underline select-none";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", children, className = "" } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ("href" in props && typeof props.href === "string") {
    const {
      variant: _v,
      size: _s,
      children: _c,
      className: _cl,
      href,
      ...anchorProps
    } = props;
    void _v;
    void _s;
    void _c;
    void _cl;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    children: _c,
    className: _cl,
    type = "button",
    ...buttonProps
  } = props;
  void _v;
  void _s;
  void _c;
  void _cl;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
