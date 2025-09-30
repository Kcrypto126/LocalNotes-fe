// UiButton.tsx
import React from "react";
import { Link } from "react-router";

export type UiButtonProps = {
  to?: string; // if provided, renders a react-router <Link>
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  frontIcon?: React.ReactNode; // icon displayed before the label
  backIcon?: React.ReactNode; // icon displayed after the label
  className?: string; // additional classes
  children?: React.ReactNode; // label / content
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
} & React.HTMLAttributes<HTMLButtonElement>;

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const UiButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  UiButtonProps
>((props, ref) => {
  const {
    to,
    onClick,
    frontIcon,
    backIcon,
    className = "",
    children,
    type = "button",
    disabled = false,
    ariaLabel,
    ...rest
  } = props;

  const mergedClassName = `${baseClasses} ${className}`.trim();

  // If a `to` prop is supplied and the button is not disabled => render Link
  if (to && !disabled) {
    return (
      <Link
        to={to}
        onClick={onClick as any}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={mergedClassName}
        aria-label={ariaLabel}
        {...(rest as any)}
      >
        {frontIcon && <span aria-hidden className="flex items-center">{frontIcon}</span>}
        {children && <span>{children}</span>}
        {backIcon && <span aria-hidden className="flex items-center">{backIcon}</span>}
      </Link>
    );
  }

  // Otherwise render native button (handles disabled)
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={mergedClassName}
      disabled={disabled}
      aria-label={ariaLabel}
      {...rest}
    >
      {frontIcon && <span aria-hidden className="flex items-center">{frontIcon}</span>}
      {children && <span>{children}</span>}
      {backIcon && <span aria-hidden className="flex items-center">{backIcon}</span>}
    </button>
  );
});

UiButton.displayName = "UiButton";

export default UiButton;
