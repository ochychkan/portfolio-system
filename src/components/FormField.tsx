import { useId, type ComponentProps } from "react";

type FormFieldProps = Omit<
  ComponentProps<"input">,
  "className" | "aria-invalid"
> & {
  /** Підпис над полем. Обов'язковий. */
  label: string;
  /** Показує стан помилки: межа, іконка й текст під полем. */
  error?: boolean;
  /** Текст помилки: що не так і як виправити. */
  errorText?: string;
};

const base =
  "w-full rounded-control border-2 px-6 py-3 font-body text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const states = {
  default: "border-accent bg-ink text-canvas placeholder:text-accent-fill hover:border-ink",
  error: "border-danger bg-ink text-canvas placeholder:text-accent-fill hover:border-ink",
  disabled:
    "cursor-not-allowed border-dashed border-ink-muted bg-canvas text-ink-muted placeholder:text-ink-muted",
};

/** Текстове поле з підписом і повідомленням про помилку. */
export function FormField({
  label,
  error = false,
  errorText = "Check this field.",
  disabled = false,
  type = "text",
  id,
  "aria-describedby": describedBy,
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  // Вимкнене поле не можна виправити, тому помилку в ньому не показуємо.
  const showError = error && !disabled;
  const state = disabled ? "disabled" : showError ? "error" : "default";

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="font-body text-nav text-ink">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={
          [describedBy, showError && errorId].filter(Boolean).join(" ") ||
          undefined
        }
        className={`${base} ${states[state]}`}
      />
      {showError && (
        <p id={errorId} className="flex items-center gap-2 font-body text-nav text-danger">
          <ErrorIcon />
          {errorText}
        </p>
      )}
    </div>
  );
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="7" />
      <path d="M8 4.5v4M8 11.5v.01" />
    </svg>
  );
}
