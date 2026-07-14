/**
 * Form component for adding categories
 */

import React from "react";
import { TextField, Button } from "../vibes";
import { useCategoryForm, CATEGORY_ICON_OPTIONS } from "../hooks/useCategoryForm";
import { COLORS } from "../constants/colors";

interface CategoryFormProps {
  onSubmit: (data: { name: string; icon: string }) => Promise<void>;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function CategoryForm({ onSubmit, onSuccess, onCancel }: CategoryFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useCategoryForm({ onSubmit, onSuccess });

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: 600,
    color: COLORS.text.primary,
  };

  const iconGridStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
  };

  const getIconButtonStyle = (icon: string): React.CSSProperties => ({
    width: "2.5rem",
    height: "2.5rem",
    fontSize: "1.25rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "0.375rem",
    border: `2px solid ${
      formData.icon === icon ? COLORS.primary.p06 : COLORS.border
    }`,
    background: COLORS.background.main,
    cursor: "pointer",
  });

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <TextField
        label="Name"
        type="text"
        placeholder="Enter category name"
        value={formData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        error={errors.name}
        fullWidth
        required
      />

      <div>
        <div style={labelStyle}>Icon</div>
        <div style={{ ...iconGridStyle, marginTop: "0.5rem" }}>
          {CATEGORY_ICON_OPTIONS.map((icon) => (
            <button
              key={icon}
              type="button"
              aria-label={`Select icon ${icon}`}
              aria-pressed={formData.icon === icon}
              style={getIconButtonStyle(icon)}
              onClick={() => handleChange("icon", icon)}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      <div style={buttonGroupStyle}>
        <Button type="submit" variant="primary" disabled={isSubmitting} fullWidth>
          {isSubmitting ? "Adding..." : "Add Category"}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
