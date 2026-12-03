import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BlobShape, BrainIcon, CareArt, CommunityArt } from "@/assets/hero/art";
import { Pillar } from "./Pillar";

const icons = { wellness: BrainIcon, community: CommunityArt, care: CareArt };

type Args = { label: string; icon: keyof typeof icons };

const meta = {
  title: "Components/Pillar",
  argTypes: {
    label: { control: "text", description: "Підпис під іконкою." },
    icon: {
      control: "select",
      options: Object.keys(icons),
      description: "Зразок іконки. У коді це SVG-компонент.",
    },
  },
  args: { label: "Mental wellness", icon: "wellness" },
  render: ({ label, icon }) => (
    <Pillar
      label={label}
      icon={icons[icon]}
      // Лише іконка мозку не має власної плями.
      backdrop={icon === "wellness" ? BlobShape : undefined}
    />
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
