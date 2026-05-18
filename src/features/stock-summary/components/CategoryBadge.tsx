interface Props {
    category: string;
}

const CategoryBadge = ({ category }: Props) => {
    return(
        <span className="px-3 py-1 rounded-full bg-white/5 text-white/60 text-sm">{category}</span>
    )
}

export default CategoryBadge;