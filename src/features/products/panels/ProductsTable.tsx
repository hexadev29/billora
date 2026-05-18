import ProductsRow from "./ProductsRow";
import { type Product } from "../../types/product.type";

interface ProductsTableProps {
    products: Product[];
    totalProducts: number;
    deletingProductCode: string | null;
    onEditProduct: (product: Product) => void;
    onDeleteProduct: (product: Product) => void;
}

const ProductsTable = ({
    products,
    totalProducts,
    deletingProductCode,
    onEditProduct,
    onDeleteProduct,
}: ProductsTableProps) => {
    return(
        <div className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden">
            
            {/* Header */}
        <div className="bg-black/40 grid grid-cols-[1.2fr_2fr_1.3fr_1.2fr_1.2fr] px-6 py-4 text-base font-semibold text-white/50 border-b border-white/5">
            <div>Product Code</div>
            <div>Product Name</div>
            <div>Category</div>
            <div className="text-right">Cost Price</div>
            <div className="text-right">Actions</div>
        </div>


            {/* Rows */}
            {products.map((product) => (
                <ProductsRow
                    key={product.code}
                    product={product}
                    isDeleting={deletingProductCode === product.code}
                    onEdit={() => onEditProduct(product)}
                    onDelete={() => onDeleteProduct(product)}
                />
            ))}

            <div className="border-t border-white/5 px-5 py-4 flex items-center justify-between">
                {/*Left*/}
                <div className="text-sm text-white/50">Showing {products.length} of {totalProducts} Products</div>

                {/*Right Pagination*/}
                <div className="flex items-center gap-3">
                    <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Previous</div>
                    <button className="w-8 h-8 rounded-lg bg-white/90 text-black text-sm flex items-center justify-center cursor-pointer">1</button>
                    <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Next</div>
                </div>
            </div>
        </div>
    )
}

export default ProductsTable;