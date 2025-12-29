import { ComponentConfig } from "@measured/puck";
import styles from "./button.module.css";
import { ColorPickerField } from "../shared/fields/color-picker/color-picker";
import { Icon } from "../shared/fields/icon/icon";
import { PuckButtonProps, PuckButtonSchema } from "./button.schema";

type ButtonProps = {
  label: string;

  href?: string;
  target?: "_self" | "_blank";

  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  disabled?: boolean;

  bgColor?: string;
  textColor?: string;
  hoverBgColor?: string;

  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
};

function CustomButton({
  label,
  href,
  target = "_self",
  size = "md",
  fullWidth = false,
  disabled = false,
  bgColor = "#2563eb",
  textColor = "#ffffff",
  hoverBgColor = "#1d4ed8",
  iconLeft,
  iconRight,
}: ButtonProps) {
  const className = [
    styles.button,
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
  ]
    .filter(Boolean)
    .join(" ");

  const style: React.CSSProperties = {
    backgroundColor: bgColor,
    color: textColor,
  };

  const sharedProps = {
    className,
    style,
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      (e.currentTarget as HTMLElement).style.backgroundColor = hoverBgColor;
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      (e.currentTarget as HTMLElement).style.backgroundColor = bgColor;
    },
  };

  const content = (
    <>
      {iconLeft && <span className={styles.icon}>{iconLeft}</span>}
      <span>{label}</span>
      {iconRight && <span className={styles.icon}>{iconRight}</span>}
    </>
  );

  if (href && !disabled) {
    return (
      <a href={href} target={target} {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" disabled={disabled} {...sharedProps}>
      {content}
    </button>
  );
}

export const PuckButton: ComponentConfig<PuckButtonProps> = {
  fields: {
    label: { type: "text", label: "Text" },

    href: { type: "text", label: "Link (optional)" },
    target: {
      type: "select",
      label: "Link Target",
      options: [
        { label: "Same tab", value: "_self" },
        { label: "New tab", value: "_blank" },
      ],
    },

    size: {
      type: "select",
      options: [
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" },
      ],
    },

    fullWidth: {
      type: "radio",
      options: [
        { label: "No", value: false },
        { label: "Yes", value: true },
      ],
    },

    disabled: {
      type: "radio",
      options: [
        { label: "No", value: false },
        { label: "Yes", value: true },
      ],
    },

    bgColor: {
      type: "custom",
      label: "Background Color",
      render: ColorPickerField,
    },

    textColor: {
      type: "custom",
      label: "Text Color",
      render: ColorPickerField,
    },
    hoverBgColor: {
      type: "custom",
      label: "Hover Background",
      render: ColorPickerField,
    },

    iconLeft: {
      type: "select",
      label: "Left Icon",
      options: [
        { label: "None", value: "none" },
        { label: "Arrow Left", value: "arrow-left" },
      ],
    },

    iconRight: {
      type: "select",
      label: "Right Icon",
      options: [
        { label: "None", value: "none" },
        { label: "Arrow Right", value: "arrow-right" },
        { label: "External", value: "external" },
      ],
    },
  },

  defaultProps: {
    label: "Get Started",
    size: "md",
    fullWidth: false,
    disabled: false,
    bgColor: "#2563eb",
    textColor: "#ffffff",
    hoverBgColor: "#1d4ed8",
    iconLeft: "none",
    iconRight: "arrow-right",
    target: "_self",
  },

  render: (rawProps) => {
    const props = PuckButtonSchema.parse(rawProps);

    const { iconLeft, iconRight } = props;
    return (
      <CustomButton
        {...props}
        iconLeft={
          iconLeft && iconLeft !== "none" ? <Icon name={iconLeft} /> : undefined
        }
        iconRight={
          iconRight && iconRight !== "none" ? (
            <Icon name={iconRight} />
          ) : undefined
        }
      />
    );
  },
};
