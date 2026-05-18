import ProductsHeader from "../panels/ProductsHeader";
import ProductsTable from "../panels/ProductsTable";
import ProductsFilters from "../panels/ProductsFilters";
import { useProducts } from "../hooks/useProducts";
import DeleteProductModal from "../components/DeleteProductModal";

const ProductsPage = () => {
    const {
        products,
        filteredProducts,
        isLoading,
        loadError,
        refetchProducts,
        categories,
        search,
        setSearch,
        categoryFilter,
        setCategoryFilter,
        deletingProductCode,
        productToDelete,
        deleteError,
        onEditProduct,
        onDeleteProduct,
        closeDeleteModal,
        confirmDeleteProduct,
    } = useProducts();

    return (
        <div className="space-y-6">
            <ProductsHeader />
            <ProductsFilters
                categories={categories}
                activeCategory={categoryFilter}
                onCategoryChange={setCategoryFilter}
                search={search}
                onSearchChange={setSearch}
            />

            {isLoading ? (
                <div className="rounded-2xl border border-white/5 bg-[#141414] px-6 py-10 text-sm text-white/60">
                    Loading products...
                </div>
            ) : loadError ? (
                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-6 py-4">
                    <div className="text-sm text-red-200">{loadError}</div>
                    <button
                        type="button"
                        onClick={refetchProducts}
                        className="mt-3 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-100 transition hover:bg-red-500/10"
                    >
                        Retry
                    </button>
                </div>
            ) : products.length === 0 ? (
                <div className="rounded-2xl border border-white/5 bg-[#141414] px-6 py-10 text-center">
                    <div className="text-base font-medium text-white">No products yet</div>
                    <div className="mt-2 text-sm text-white/50">
                        Add your first product to start managing stock and product lookups.
                    </div>
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-white/5 bg-[#141414] px-6 py-10 text-center">
                    <div className="text-base font-medium text-white">No products match your filters</div>
                    <div className="mt-2 text-sm text-white/50">
                        Try changing the search term or category filter.
                    </div>
                </div>
            ) : (
                <ProductsTable
                    products={filteredProducts}
                    totalProducts={products.length}
                    deletingProductCode={deletingProductCode}
                    onEditProduct={onEditProduct}
                    onDeleteProduct={onDeleteProduct}
                />
            )}

            <DeleteProductModal
                isOpen={Boolean(productToDelete)}
                productName={productToDelete?.name ?? "this product"}
                isDeleting={Boolean(deletingProductCode)}
                errorMessage={deleteError}
                onCancel={closeDeleteModal}
                onConfirm={confirmDeleteProduct}
            />
        </div>
    );
};

export default ProductsPage;
