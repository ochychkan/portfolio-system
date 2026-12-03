import type { ComponentType, SVGProps } from "react";

type Art = ComponentType<SVGProps<SVGSVGElement>>;

type PillarProps = {
  /** Підпис під іконкою. */
  label: string;
  /** Іконка: SVG-компонент з `src/assets`. Декоративна, читачі екрана її пропускають. */
  icon: Art;
  /** Пляма під іконкою. Потрібна, лише якщо її немає в самій картинці іконки. */
  backdrop?: Art;
};

/** Опора підходу: іконка на плямі та короткий підпис. */
export function Pillar({ label, icon: Icon, backdrop: Backdrop }: PillarProps) {
  return (
    <div className="flex w-full min-w-25 flex-col items-center gap-2">
      {/* Висота місця під картинку стала, тому підписи в ряду стоять на одній лінії. */}
      <span className="flex h-25 w-full items-center justify-center">
        <span className="relative block max-w-full min-w-0">
          {Backdrop ? (
            <>
              <Backdrop className="block h-auto max-w-full" />
              {/* Іконка зменшується разом із плямою. */}
              <span className="absolute inset-0 flex items-center justify-center">
                <Icon className="h-auto w-6/13" />
              </span>
            </>
          ) : (
            <Icon className="block h-auto max-w-full" />
          )}
        </span>
      </span>
      <p className="max-w-36 text-center font-body text-nav text-ink md:text-card-title">
        {label}
      </p>
    </div>
  );
}
