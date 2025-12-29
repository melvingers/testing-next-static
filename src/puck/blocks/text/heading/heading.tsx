import { ComponentConfig } from "@measured/puck";
import styles from "./heading.module.css";
import { PuckHeadingPropsSchema, PuckHeadingProps } from "./heading.schema";
import { ColorPickerField } from "../../shared/fields/color-picker/color-picker";

export const PuckHeading: ComponentConfig<PuckHeadingProps> = {
  fields: {
    text: {
      type: "text",
      label: "Text",
    },

    level: {
      type: "select",
      label: "Heading Level",
      options: [
        { label: "H1", value: "h1" },
        { label: "H2", value: "h2" },
        { label: "H3", value: "h3" },
        { label: "H4", value: "h4" },
        { label: "H5", value: "h5" },
        { label: "H6", value: "h6" },
      ],
    },

    color: {
      type: "custom",
      label: "Text Color",
      render: ColorPickerField,
    },

    align: {
      type: "select",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },

    weight: {
      type: "select",
      label: "Font Weight",
      options: [
        { label: "Normal", value: "normal" },
        { label: "Medium", value: "medium" },
        { label: "Bold", value: "bold" },
      ],
    },

    transform: {
      type: "select",
      label: "Text Transform",
      options: [
        { label: "None", value: "none" },
        { label: "Uppercase", value: "uppercase" },
        { label: "Lowercase", value: "lowercase" },
      ],
    },

    marginBottom: {
      type: "number",
      label: "Bottom Spacing",
    },
  },

  defaultProps: PuckHeadingPropsSchema.parse({}),

  render: (rawProps) => {
    const props = PuckHeadingPropsSchema.parse(rawProps);

    const { text, level, color, align, weight, transform, marginBottom } =
      props;

    const Tag = level;

    return (
      <Tag
        className={[
          styles.heading,
          styles[align],
          styles[weight],
          styles[transform],
        ].join(" ")}
        style={{
          color,
          marginBottom,
        }}
      >
        {text}
      </Tag>
    );
  },
};
