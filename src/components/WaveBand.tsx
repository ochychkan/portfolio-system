import type { ReactNode } from "react";
import { WaveFog, WaveLine } from "@/assets/hero/art";

type WaveBandProps = {
  /** Вміст поверх лінії та туману. Без нього компонент — декоративна смуга. */
  children?: ReactNode;
};

/** Хвиляста лінія з туманом: декоративний перехід між частинами сторінки. */
export function WaveBand({ children }: WaveBandProps) {
  const withContent = Boolean(children);

  return (
    // Із вмістом туман заходить вище смуги, тому обрізає його сторінка. Порожня смуга обрізає себе сама.
    <div className={withContent ? "relative" : "relative overflow-hidden"}>
      <WaveFog
        className={`pointer-events-none absolute top-0 -left-2/13 h-auto w-11/8 max-w-none -rotate-179 ${withContent ? "-translate-y-1/9" : ""}`}
      />
      <div className="relative">
        <WaveLine className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full" />
        {/* Порожня картинка задає висоту смуги пропорційно ширині. */}
        {children ?? <svg aria-hidden="true" viewBox="0 0 6 1" className="block w-full" />}
      </div>
    </div>
  );
}
