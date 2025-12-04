import { useState, useEffect, useRef } from "react";
import { initialProducts } from "./data/products";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import ProductGrid from "./components/ProductGrid";
import Pagination from "./components/Pagination";

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list"); // 'list' or 'grid'
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(
    products.filter((p) => p.isActive)
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(12);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  // Debounce search
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      const filtered = products.filter(
        (p) =>
          p.isActive && p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
      setCurrentPage(1); // Reset to first page on search
    }, 500);
  }, [searchQuery, products]);

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: "",
    });
    setErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  // Edit handler
  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      description: product.description,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  // Form submit handler (orchestrates update/add)
  const handleFormSubmit = (submittedData, editId) => {
    const updatedProduct = {
      name: submittedData.name.trim(),
      price: parseFloat(submittedData.price),
      category: submittedData.category.trim(),
      stock: submittedData.stock ? parseInt(submittedData.stock) : 0,
      description: submittedData.description.trim(),
      isActive: true,
      tags: [], // Default empty tags for new products
    };

    if (editId) {
      // For edit, keep existing createdAt and id
      setProducts(
        products.map((p) => (p.id === editId ? { ...p, ...updatedProduct } : p))
      );
    } else {
      // For add, generate new id based on max existing id
      const maxId = Math.max(...products.map((p) => p.id), 0);
      const newId = maxId + 1;
      setProducts([
        ...products,
        { ...updatedProduct, id: newId, createdAt: new Date().toISOString() },
      ]);
    }
    resetForm();
  };

  // Controls section
  const renderControls = () => (
    <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between items-center">
      <input
        type="text"
        placeholder="Search by product name..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="flex gap-2">
        <button
          onClick={() => setView(view === "list" ? "grid" : "list")}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          {view === "list" ? "Grid View" : "List View"}
        </button>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          Add Product
        </button>
      </div>
    </div>
  );

  // Products display logic
  const renderProducts = () => {
    if (currentProducts.length === 0) {
      return (
        <p className="text-center text-gray-500 text-lg">No products found.</p>
      );
    }

    return view === "list" ? (
      <ProductTable products={currentProducts} onEdit={handleEdit} />
    ) : (
      <ProductGrid products={currentProducts} onEdit={handleEdit} />
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Product Management
        </h1>

        {renderControls()}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

        {renderProducts()}

        {showForm && (
          <ProductForm
            formData={formData}
            setFormData={setFormData}
            errors={errors}
            setErrors={setErrors}
            editingId={editingId}
            onSubmit={handleFormSubmit}
            onCancel={resetForm}
          />
        )}
      </div>
    </div>
  );
}

export default App;
