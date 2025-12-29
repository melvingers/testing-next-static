import { createCustomField } from "../create-custom-field";

export const ColorPickerField = createCustomField<string>({
  displayName: "ColorPickerField",
  renderInput: ({ id, value, onChange, readOnly }) => (
    <input
      id={id}
      type="color"
      value={value ?? "#000000"}
      disabled={readOnly}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        height: 32,
        cursor: readOnly ? "not-allowed" : "pointer",
        padding: 0,
        border: "none",
        background: "none",
      }}
    />
  ),
});
