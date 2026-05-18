interface Props {
    value: number;
}

export default function QuantityCell({ value }: Props) {
    const isPositive = value > 0;
    return(
        <span className={`font-semibold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>{isPositive ? `+${value}` : `${value}`}</span>
    )
}