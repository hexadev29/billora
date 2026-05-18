interface ButtonProps {
    children: React.ReactNode
    varient?: 'primary' | 'secondary'
    onClick?: () => void
}

export default function Button({ children, varient = 'primary', onClick }: ButtonProps) {
    const base = "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"

    const styles = varient === 'primary'
        ? "bg-blue-600 hover:bg-blue-500 text-white"
        : "bg-white/5 hover:bg-white/10 text-white"

    return (
        <button className={`${base} ${styles}`} onClick={onClick}>
            {children}
        </button>
    )
}