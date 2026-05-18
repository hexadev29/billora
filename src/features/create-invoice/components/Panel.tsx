interface PanelProps {
    children: React.ReactNode
    className?: string
}

export default function Panel({ children, className}: PanelProps){
    return(
        <div className={`bg-[#141414] border border-white/5 rounded-2xl p-5 ${className || ''}`}>
            {children}
        </div>
    )
}