import React, { useState, useEffect } from "react";
import { fetchCategories, createCategory } from "../services/api";
import { CategoryForm } from "../components/CategoryForm";
import { Modal, Button, ItemTable } from "../vibes";
import { COLORS } from "../constants/colors";

interface Category {
  id: number;
  name: string;
  icon: string;
}

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAddCategory = async (data: { name: string; icon: string }) => {
    await createCategory(data.name, data.icon);
  };

  const handleAddSuccess = () => {
    setIsAddModalOpen(false);
    setIsSuccessModalOpen(true);
    loadCategories();
  };

  const handleContinue = () => {
    setIsSuccessModalOpen(false);
  };

  const pageStyle: React.CSSProperties = {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
  };

  const loadingStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  };

  const successTextStyle: React.CSSProperties = {
    fontSize: "1rem",
    color: COLORS.text.primary,
    marginBottom: "1.5rem",
  };

  const columns = [
    {
      key: "name",
      header: "Category",
      render: (item: Category) => (
        <span>
          {item.icon} {item.name}
        </span>
      ),
    },
  ];

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Categories</h1>
        <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
          Add Category
        </Button>
      </div>

      <div style={{ marginTop: "32px" }}>
        {loading ? (
          <div style={loadingStyle}>Loading...</div>
        ) : (
          <ItemTable
            columns={columns}
            data={categories}
            emptyMessage="No categories yet. Add one to get started."
          />
        )}
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Category"
      >
        <CategoryForm
          onSubmit={handleAddCategory}
          onSuccess={handleAddSuccess}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={handleContinue}
        title="Category Added"
      >
        <p style={successTextStyle}>Your new category has been added.</p>
        <Button variant="primary" onClick={handleContinue} fullWidth>
          Continue
        </Button>
      </Modal>
    </div>
  );
};

export default CategoriesPage;
