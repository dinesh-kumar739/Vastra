
const VastraLogo = ({ light = false, width = 160, className = '' }) => {
    const color = light ? '#FAF9F6' : '#182B32';

    return (
        <div
            className={`inline-flex items-center ${className}`}
            style={{ width }}
            aria-label="VASTRA"
        >
            <svg
                viewBox="0 0 300 100"
                className="h-auto w-full"
                role="img"
                aria-label="VASTRA"
            >
                <defs>
                    <linearGradient id="vastraCopper" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#D39A70" />
                        <stop offset="100%" stopColor="#B77B54" />
                    </linearGradient>
                </defs>

                {/* Custom flowing V monogram */}
                <path
                    d="M12 13 L43 83 L74 13"
                    fill="none"
                    stroke={color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M31 39 C42 56 52 64 67 75"
                    fill="none"
                    stroke="url(#vastraCopper)"
                    strokeWidth="5"
                    strokeLinecap="round"
                />

                {/* Wordmark */}
                <text
                    x="91"
                    y="59"
                    fill={color}
                    fontFamily="Georgia, 'Times New Roman', serif"
                    fontSize="35"
                    letterSpacing="3"
                >
                    VASTRA
                </text>
                <path
                    d="M93 72 H278"
                    stroke="url(#vastraCopper)"
                    strokeWidth="1.5"
                />
            </svg>
        </div>
    );
};

export default VastraLogo;
