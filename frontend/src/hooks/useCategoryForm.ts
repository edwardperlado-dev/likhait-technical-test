/**
 * Custom hook for managing category form state and validation
 */

import { useState } from "react";

export const CATEGORY_ICON_OPTIONS = [
  "📦",
  "🍔",
  "☕",
  "🛒",
  "🚗",
  "⛽",
  "🚌",
  "🎬",
  "🎮",
  "🛍️",
  "👕",
  "📄",
  "💡",
  "📱",
  "🏥",
  "💊",
  "📚",
  "🎓",
  "✈️",
  "🏨",
  "🏠",
  "🔧",
  "💪",
  "🎁",
  "🐾",
  "👶",
  "💰",
  "💳",
];

interface CategoryFormData {
  name: string;
  icon: string;
}

interface UseCategoryFormProps {
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onSuccess?: () => void;
}

export function useCategoryForm({ onSubmit, onSuccess }: UseCategoryFormProps) {
  const [formData, setFormData] = useState<CategoryFormData>({
    name: "",
    icon: CATEGORY_ICON_OPTIONS[0],
  });
  const [errors, setErrors] = useState<Partial<CategoryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof CategoryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CategoryFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({ name: "", icon: CATEGORY_ICON_OPTIONS[0] });
      setErrors({});
      onSuccess?.();
    } catch (error) {
      setErrors({
        name: error instanceof Error ? error.message : "Failed to create category",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: "", icon: CATEGORY_ICON_OPTIONS[0] });
    setErrors({});
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
