interface StarRatingProps {
    rating?: number
    onChange?: (value: number) => void
}

function StarRating({ rating = 0, onChange }: StarRatingProps) {
    return (
        <div style={{ display: 'inline-flex', gap: '4px' }}>
            {Array.from({ length: 5 }, (_, i) => (
                <svg
                    key={i}
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    onClick={() => onChange?.(i + 1)}
                    style={{ cursor: onChange ? 'pointer' : 'default' }}
                >
                    <polygon
                        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                        fill={i < rating ? '#facc15' : 'transparent'}
                        stroke="#facc15"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    />
                </svg>
            ))}
        </div>
    )
}

export default StarRating
