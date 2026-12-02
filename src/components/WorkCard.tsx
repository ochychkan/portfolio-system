import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

type WorkCardProps = Omit<
  ComponentProps<typeof Link>,
  "className" | "children" | "title"
> & {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: одне-два речення. */
  description: string;
  /** Обкладинка: імпортована картинка з `src/assets`. Обрізається під пропорцію `aspect-cover`. */
  cover: ImageProps["src"];
  /** Опис обкладинки для читачів екрана. Порожній, якщо картинка нічого не додає до назви. */
  coverAlt?: string;
};

/** Картка роботи: уся картка — одне посилання на роботу. */
export function WorkCard({
  title,
  description,
  cover,
  coverAlt = "",
  ...props
}: WorkCardProps) {
  return (
    <Link
      {...props}
      className="group flex h-full w-full flex-col overflow-hidden rounded-card border-2 border-accent bg-canvas font-body hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Image
        src={cover}
        alt={coverAlt}
        sizes="(min-width: 640px) 50vw, 100vw"
        className="aspect-cover h-auto w-full object-cover"
      />
      <div className="flex flex-col gap-2 p-6">
        <h3 className="font-display text-card-title text-ink underline-offset-4 group-hover:underline">
          {title}
        </h3>
        <p className="text-body text-ink-muted">{description}</p>
      </div>
    </Link>
  );
}
