import { Trash, Box, Pencil } from "lucide-react";
import CategoryBadge from "../components/CategoryBadge";
import { type Product } from "../../types/product.type";

interface ProductsRowProps {
    product: Product;
    isDeleting: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

const ProductsRow = ({ product, isDeleting, onEdit, onDelete }: ProductsRowProps) => {
    return(
        <div className="grid grid-cols-[1.2fr_2fr_1.3fr_1.2fr_1.2fr] px-6 py-5 text-base items-center border-b border-white/5 hover:bg-[#1A1A1A] transition-all duration-200">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                    <Box size={20} className="text-white/60" />
                </div>
                <span className="text-[#878787] font-medium">
                    {product.code}
                </span>
            </div>

            <div className="font-medium text-white">{product.name}</div>

            <div>
                <CategoryBadge label={product.category}/>
            </div>

            <div className="font-semibold text-white text-right">
                {product.costPrice.toLocaleString()} AED
            </div>

            <div className="flex justify-end gap-3">
                <button className="
                    w-9 h-9
                    flex items-center justify-center
                    bg-black
                    rounded-lg
                    text-[#94A3B8]
                    hover:text-white
                    transition-all duration-200
                    cursor-pointer
                "
                    onClick={onEdit}
                    type="button"
                    aria-label={`Edit ${product.name}`}
                >
                    <Pencil size={16} />
                </button>

                <button className="
                    w-9 h-9
                    flex items-center justify-center
                    bg-black
                    rounded-lg
                    text-[#94A3B8]
                    hover:text-red-500
                    hover:bg-[#321318]
                    transition-all duration-200
                    cursor-pointer
                "
                    onClick={onDelete}
                    type="button"
                    disabled={isDeleting}
                    aria-label={`Delete ${product.name}`}
                >
                    <Trash size={16} />
                </button>
            </div>
        </div>
    )
}

export default ProductsRow;