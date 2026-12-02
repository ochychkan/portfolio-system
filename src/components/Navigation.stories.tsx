import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  argTypes: {
    activeHref: {
      control: "select",
      options: ["/projects", "/about", "/contact", "/"],
      description:
        "Адреса поточної сторінки. `/` — головна: жоден пункт не активний.",
    },
    menuLabel: {
      control: "text",
      table: { defaultValue: { summary: "Menu" } },
    },
    items: { control: false },
  },
  args: { activeHref: "/projects", menuLabel: "Menu" },
  parameters: {
    controls: { include: ["activeHref", "menuLabel", "items"] },
  },
  // Текст під меню показує, що відкрита панель лягає поверх сторінки й не зсуває її.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-8">
        <Story />
        <p>
          I design digital services that help people reach their goals and take
          care of themselves.
        </p>
        <p className="text-ink-muted">
          This text stays in place when the menu opens on a narrow screen.
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
