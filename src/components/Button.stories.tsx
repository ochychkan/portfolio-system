import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "select",
      options: ["default", "large"],
      table: { defaultValue: { summary: "default" } },
    },
    disabled: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    disabledReason: { control: "text" },
    children: { control: "text", description: "Напис на кнопці." },
    href: {
      control: "text",
      description:
        "Адреса. Якщо задана, замість кнопки буде посилання з тим самим виглядом (`disabled` тоді не діє).",
      table: { defaultValue: { summary: "немає" } },
    },
    type: {
      control: false,
      description: "Тип HTML-кнопки. Для надсилання форми — `submit`.",
      table: { defaultValue: { summary: "button" } },
    },
    onClick: { control: false, description: "Дія після натискання." },
  },
  args: {
    children: "Get in touch",
    variant: "primary",
    size: "default",
    disabled: false,
    disabledReason: "Fill in your email to send the message.",
  },
  parameters: {
    controls: {
      include: ["variant", "size", "disabled", "disabledReason", "children", "href"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: ({ variant, size, disabled, disabledReason, href, children }) =>
    href ? (
      <Button href={href} variant={variant} size={size}>
        {children}
      </Button>
    ) : (
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        disabledReason={disabledReason}
      >
        {children}
      </Button>
    ),
};
