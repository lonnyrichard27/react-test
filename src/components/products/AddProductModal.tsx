import { useState, useRef, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useAddProduct, useAllProducts, useCategories } from "@/hooks/useProducts";
import { CustomInput } from "@/components/ui/CustomInput";
import { SearchableDropdown } from "@/components/ui/SearchableDropdown";
import { Spinner } from "@/components/ui/Spinner";

interface AddProductModalProps {
  onClose: () => void;
}

interface ProductFormData {
  title: string;
  price: number;
  stock: number;
  description: string;
  category: string;
  brand: string;
}

export function AddProductModal({ onClose }: AddProductModalProps) {
  const { data: categories = [] } = useCategories();
  const { data: productsData } = useAllProducts();
  const brands = [...new Set((productsData?.products ?? []).map((p) => p.brand).filter(Boolean))].sort();
  const addMutation = useAddProduct();
  const [success, setSuccess] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const {
    register,
    control,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    defaultValues: {
      title: "",
      price: 0,
      stock: 0,
      description: "",
      category: "",
      brand: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    dialogRef.current?.showModal();
    setFocus("title");

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose, setFocus]);

  const onSubmit = async (data: ProductFormData) => {
    try {
      await addMutation.mutateAsync({
        title: data.title.trim(),
        price: data.price,
        stock: data.stock,
        description: data.description.trim(),
        category: data.category,
        brand: data.brand.trim(),
      });
      setSuccess(true);
      setTimeout(onClose, 1200);
    } catch {
      // mutation error is surfaced via addMutation.error
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-auto w-full max-w-lg rounded-xl border-0 bg-white p-0 shadow-2xl backdrop:bg-black/50"
      aria-label="Add new product"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Add New Product</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close dialog"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {success ? (
          <div role="alert" className="rounded-lg bg-green-50 p-4 text-center text-green-800">
            Product added successfully!
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {addMutation.error && (
              <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {addMutation.error instanceof Error
                  ? addMutation.error.message
                  : "Failed to add product"}
              </div>
            )}

            <CustomInput
              id="add-title"
              label="Title"
              required
              error={errors.title}
              registration={register("title", { required: "Title is required" })}
            />

            <div className="grid grid-cols-2 gap-4">
              <CustomInput
                id="add-price"
                label="Price ($)"
                required
                type="number"
                step="0.01"
                error={errors.price}
                registration={register("price", {
                  required: "Price is required",
                  valueAsNumber: true,
                  validate: (v) => v > 0 || "Price must be greater than 0",
                })}
              />
              <CustomInput
                id="add-stock"
                label="Stock"
                required
                type="number"
                error={errors.stock}
                registration={register("stock", {
                  required: "Stock is required",
                  valueAsNumber: true,
                  validate: (v) => v >= 0 || "Stock cannot be negative",
                })}
              />
            </div>

            <Controller
              name="category"
              control={control}
              rules={{ required: "Category is required" }}
              render={({ field }) => (
                <SearchableDropdown
                  id="add-category"
                  label="Category"
                  required
                  options={categories}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Select a category"
                  error={errors.category?.message}
                />
              )}
            />

            <Controller
              name="brand"
              control={control}
              render={({ field }) => (
                <SearchableDropdown
                  id="add-brand"
                  label="Brand"
                  options={brands}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Select a brand"
                />
              )}
            />

            <CustomInput
              id="add-desc"
              label="Description"
              required
              type="textarea"
              rows={3}
              error={errors.description}
              registration={register("description", { required: "Description is required" })}
            />

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white"
              >
                {isSubmitting && <Spinner size="sm" />}
                {isSubmitting ? "Adding..." : "Add product"}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
