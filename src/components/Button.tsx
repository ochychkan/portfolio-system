"use client";

import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent } from "react";

type LookProps = {
  /** Вигляд кнопки: `primary` — основна із заливкою, `secondary` — другорядна з межею. */
  variant?: "primary" | "secondary";
  /** Розмір: `default` — звичайний, `large` — великий. */
  size?: "default" | "large";
};

type ActionProps = Omit<
  ComponentProps<"button">,
  "disabled" | "aria-disabled" | "className"
> & LookProps & {
  href?: undefined;
  /** Вимикає дію. Кнопка лишається у фокусі: ставиться `aria-disabled`, а не `disabled`. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона зараз не працює. */
  disabledReason?: string;
};

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> &
  LookProps & {
    disabled?: undefined;
    disabledReason?: undefined;
  };

type ButtonProps = ActionProps | LinkProps;

const base =
  "rounded-control border-2 font-body text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const sizes = {
  default: "px-6 py-2",
  large: "px-8 py-4",
};

const variants = {
  primary:
    "cursor-pointer border-accent-fill bg-accent-fill text-ink hover:border-ink",
  secondary:
    "cursor-pointer border-accent text-ink hover:border-ink hover:bg-accent-fill/40",
};

const disabledVariants = {
  primary:
    "cursor-not-allowed border-dashed border-ink-muted bg-accent-fill/40 text-ink-muted",
  secondary: "cursor-not-allowed border-dashed border-ink-muted text-ink-muted",
};

/** Кнопка запускає дію: надіслати форму, відкрити, підтвердити. З `href` — це посилання з виглядом кнопки. */
export function Button(props: ButtonProps) {
  return props.href === undefined ? (
    <ActionButton {...props} />
  ) : (
    <ButtonLink {...props} />
  );
}

function ButtonLink({ variant = "primary", size = "default", ...props }: LinkProps) {
  return (
    <Link
      {...props}
      className={`inline-block text-center ${base} ${sizes[size]} ${variants[variant]}`}
    />
  );
}

function ActionButton({
  variant = "primary",
  size = "default",
  disabled = false,
  disabledReason,
  type = "button",
  onClick,
  "aria-describedby": describedBy,
  ...props
}: ActionProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      // Вимкнена кнопка не виконує дію й не надсилає форму.
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  // Обгортка є завжди: інакше під час вимкнення кнопка створилася б заново й загубила фокус.
  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...props}
        type={type}
        onClick={handleClick}
        aria-disabled={disabled || undefined}
        aria-describedby={
          [describedBy, showReason && reasonId].filter(Boolean).join(" ") ||
          undefined
        }
        className={`${base} ${sizes[size]} ${(disabled ? disabledVariants : variants)[variant]}`}
      >
        {props.children}
      </button>
      {showReason && (
        <p id={reasonId} className="font-body text-nav text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
