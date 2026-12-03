import Image from "next/image";
import Link from "next/link";
import {
  BlobShape,
  BrainIcon,
  CareArt,
  CommunityArt,
  EyebrowLine,
  MushroomLogo,
  SunIcon,
  ToggleIcon,
} from "@/assets/hero/art";
import background from "@/assets/hero/background.png";
import { PrototypeIcon, ResearchIcon, ScreensIcon } from "@/assets/process/art";
import { Button } from "@/components/Button";
import { Navigation } from "@/components/Navigation";
import { Pillar } from "@/components/Pillar";
import { WaveBand } from "@/components/WaveBand";

// Окремих сторінок ще немає, тому пункти ведуть на якорі.
const menu = [
  { label: "About me", href: "#about" },
  { label: "Projects", href: "#cases" },
  { label: "Contacts", href: "#contact" },
];

const pillars = [
  { label: "Mental wellness", icon: BrainIcon, backdrop: BlobShape },
  { label: "Community", icon: CommunityArt },
  { label: "User Care", icon: CareArt },
];

const steps = [
  {
    label: "Research",
    icon: ResearchIcon,
    text: "I explore the people, their goals and similar services to find what really needs solving.",
  },
  {
    label: "Prototypes",
    icon: PrototypeIcon,
    text: "I turn findings into user flows, wireframes and a clickable prototype in Figma.",
  },
  {
    label: "Screens",
    icon: ScreensIcon,
    text: "I design clear, responsive screens with consistent typography, colors and care.",
  },
];

export default function Home() {
  return (
    <main>
      <div className="relative overflow-hidden lg:pb-section">
        <div className="relative grid">
          {/* Задає висоту першого екрана на широкому екрані за пропорцією фону. */}
          <div aria-hidden="true" className="col-start-1 row-start-1 hidden aspect-hero w-full lg:block" />
          <Image
            src={background}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-right-bottom lg:-translate-y-1/12 lg:object-center"
          />

          <div className="relative col-start-1 row-start-1 flex flex-col">
            <header className="relative z-10 bg-canvas/50 px-4 py-2 md:px-8">
              <div className="mx-auto flex max-w-page items-center gap-4">
                <Link
                  href="/"
                  aria-label="Home"
                  className="shrink-0 rounded-control text-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <MushroomLogo />
                </Link>
                <div className="flex flex-1 self-end md:flex-none">
                  <Navigation items={menu} />
                </div>
                {/* Перемикач теми поки декоративний: світлої теми ще немає. */}
                <div aria-hidden="true" className="flex items-center gap-2 md:ml-auto">
                  <SunIcon />
                  <ToggleIcon />
                </div>
              </div>
            </header>

            <div className="px-2 py-8 md:px-8 lg:py-section">
              <div className="mx-auto max-w-page">
                <div className="flex flex-col items-start gap-8 rounded-card bg-canvas/50 p-4 md:w-2/3 md:p-8 lg:w-5/11">
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 md:gap-8">
                        <p className="whitespace-nowrap font-body text-eyebrow text-accent">UI/UX DESIGNER</p>
                        <EyebrowLine />
                      </div>
                      <h1 className="font-display text-display-small text-ink md:text-display">
                        <span className="block">Designing</span>
                        <span className="block">small steps</span>
                        <span className="block">to a brighter mind</span>
                      </h1>
                    </div>
                    <p className="md:w-2/3">
                      I create digital products for mental wellness and goal setting - with care,
                      empathy and a bit of magic.
                    </p>
                  </div>
                  <Button href="#contact" size="large">
                    Discuss your project
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative pb-8 lg:absolute lg:inset-x-0 lg:bottom-0">
          <WaveBand>
            <ul className="relative mx-auto flex items-start justify-between px-2 md:w-2/3 md:px-6 lg:pb-8">
              {pillars.map((pillar) => (
                <li key={pillar.label} className="min-w-25 flex-1 md:flex-none">
                  <Pillar {...pillar} />
                </li>
              ))}
            </ul>
          </WaveBand>
        </div>
      </div>

      {/* Місця для наступних блоків: на них ведуть меню й кнопка. */}
      <section id="about" aria-label="About me" />
      <section id="cases" aria-label="Projects" />

      <section id="process" aria-labelledby="process-title" className="pt-section">
        <div className="mx-auto flex max-w-page flex-col items-center gap-8 px-4 pb-8 md:px-8">
          <div className="flex w-full flex-col items-center gap-4 text-center">
            <p className="self-start font-body text-eyebrow text-accent">HOW I WORK</p>
            <h2 id="process-title" className="font-display text-display-small text-ink">
              My design process
            </h2>
          </div>
          <ol className="grid w-full gap-6 lg:grid-cols-3">
            {steps.map(({ text, ...step }) => (
              <li
                key={step.label}
                className="flex flex-col items-center gap-4 rounded-card border-2 border-accent p-6 text-center"
              >
                <Pillar {...step} backdrop={BlobShape} />
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <Button href="#contact" size="large">
            Write to me
          </Button>
        </div>
        <WaveBand />
      </section>

      <section id="contact" aria-label="Contacts" />
    </main>
  );
}
