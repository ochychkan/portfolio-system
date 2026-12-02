import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.webp";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    coverAlt: {
      control: "text",
      table: { defaultValue: { summary: "порожній" } },
    },
    href: { control: "text", description: "Адреса сторінки роботи." },
    cover: { control: false },
  },
  args: {
    title: "Healthy habits app",
    description: "A mobile service that helps people build routines and take care of themselves.",
    coverAlt: "",
    href: "#",
    cover,
  },
  parameters: {
    controls: { include: ["title", "description", "coverAlt", "href", "cover"] },
  },
  // Картка займає всю ширину колонки, тому в історії вона стоїть у сітці, як на сторінці.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
