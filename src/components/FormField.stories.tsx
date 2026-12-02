import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  argTypes: {
    label: { control: "text" },
    defaultValue: {
      control: "text",
      description: "Початкове значення поля. Непорожнє — стан «заповнене».",
    },
    placeholder: { control: "text", description: "Підказка в порожньому полі." },
    error: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    errorText: {
      control: "text",
      table: { defaultValue: { summary: "Check this field." } },
    },
    disabled: {
      control: "boolean",
      description: "Вимикає поле.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  args: {
    label: "Email",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorText: "Enter a valid email address.",
    disabled: false,
  },
  parameters: {
    controls: {
      include: ["label", "defaultValue", "placeholder", "error", "errorText", "disabled"],
    },
  },
  // key: без нього поле не оновиться, коли значення змінюють у Controls.
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
