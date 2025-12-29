import type { CustomFieldRender } from "@measured/puck";
import React from "react";

type RenderInputProps<T> = {
  id: string;
  value: T;
  onChange: (value: T) => void;
  readOnly?: boolean;
};

type CreateCustomFieldOptions<T> = {
  renderInput: (props: RenderInputProps<T>) => React.ReactNode;
  displayName?: string;
};

type NamedCustomFieldRender<T> = CustomFieldRender<T> & {
  displayName?: string;
};

export function createCustomField<T>(
  options: CreateCustomFieldOptions<T>,
): CustomFieldRender<T> {
  const CustomField: NamedCustomFieldRender<T> = ({
    field,
    id,
    value,
    onChange,
    readOnly,
  }) => {
    return (
      <label
        htmlFor={id}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontSize: 12,
          fontWeight: 500,
        }}
      >
        {field.label && <span style={{ opacity: 0.75 }}>{field.label}</span>}

        {options.renderInput({
          id,
          value,
          onChange,
          readOnly,
        })}
      </label>
    );
  };

  CustomField.displayName = options.displayName ?? "PuckCustomField";

  return CustomField;
}
