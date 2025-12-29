import { ComponentConfig } from "@measured/puck";
import {
  PuckParagraphPropsSchema,
  PuckParagraphProps,
} from "./paragraph.schema";
import styles from "./paragraph.module.css";
import { ColorPickerField } from "../../shared/fields/color-picker/color-picker";

export const PuckParagraph: ComponentConfig<PuckParagraphProps> = {
  fields: {
    text: { type: "textarea" },

    color: {
      type: "custom",
      label: "Text Color",
      render: ColorPickerField,
    },

    align: {
      type: "select",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },

    weight: {
      type: "select",
      options: [
        { label: "Normal", value: "normal" },
        { label: "Medium", value: "medium" },
      ],
    },

    transform: {
      type: "select",
      options: [
        { label: "None", value: "none" },
        { label: "Uppercase", value: "uppercase" },
        { label: "Lowercase", value: "lowercase" },
      ],
    },

    marginBottom: { type: "number" },
  },

  defaultProps: PuckParagraphPropsSchema.parse({}),

  render: ({ text, color, align, weight, transform, marginBottom }) => (
    <p
      className={[
        styles.paragraph,
        styles[align],
        styles[weight],
        styles[transform],
      ].join(" ")}
      style={{ color, marginBottom }}
    >
      {text}
    </p>
  ),
};
