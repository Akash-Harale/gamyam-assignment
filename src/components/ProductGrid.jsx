const ProductGrid = ({ products, onEdit }) => {
  return (
    <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">
              {product.name}
            </h3>
            <p className="text-2xl font-bold text-blue-600 mb-2">
              ₹{product.price}
            </p>
            <p className="text-sm text-gray-500 mb-2">{product.category}</p>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {product.description}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-green-600 font-medium">
                Stock: {product.stock}
              </span>
              <button
                onClick={() => onEdit(product)}
                className="cursor-pointer text-blue-600 hover:text-blue-900 font-medium transition-colors"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
