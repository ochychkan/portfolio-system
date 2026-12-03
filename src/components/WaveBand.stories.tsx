import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BlobShape, BrainIcon, CareArt, CommunityArt } from "@/assets/hero/art";
import { Pillar } from "./Pillar";
import { WaveBand } from "./WaveBand";

type Args = { withContent: boolean };

const meta = {
  title: "Components/WaveBand",
  parameters: { layout: "fullscreen" },
  argTypes: {
    withContent: {
      control: "boolean",
      description: "Показати вміст поверх лінії. У коді це `children`.",
    },
  },
  args: { withContent: false },
  render: ({ withContent }) => (
    <div className="overflow-hidden py-8">
      <WaveBand>
        {withContent ? (
          <div className="flex justify-around gap-2 pb-8">
            <Pillar label="Mental wellness" icon={BrainIcon} backdrop={BlobShape} />
            <Pillar label="Community" icon={CommunityArt} />
            <Pillar label="User Care" icon={CareArt} />
          </div>
        ) : undefined}
      </WaveBand>
    </div>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
