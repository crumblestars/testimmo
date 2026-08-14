interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo = ({ className = '', variant = 'light' }: LogoProps) => {
  const greenColor = variant === 'light' ? '#1B3A2F' : '#FAF8F5';
  const goldColor = '#B8935A';

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Amanouz Groupement Marrakech"
    >
      {/* Palme */}
      <g transform="translate(305, 95)">
        <rect x="-1" y="0" width="2" height="80" fill={greenColor} />
        <path d="M0 0 Q-3 -25 -15 -35 Q-5 -20 0 0" fill={greenColor} />
        <path d="M0 0 Q3 -25 15 -35 Q5 -20 0 0" fill={greenColor} />
        <path d="M0 -5 Q-8 -30 -25 -45 Q-12 -25 0 -5" fill={greenColor} />
        <path d="M0 -5 Q8 -30 25 -45 Q12 -25 0 -5" fill={greenColor} />
        <path d="M0 -10 Q-5 -40 -18 -55 Q-8 -35 0 -10" fill={greenColor} />
        <path d="M0 -10 Q5 -40 18 -55 Q8 -35 0 -10" fill={greenColor} />
        <path d="M0 -15 Q0 -45 -2 -60 Q0 -40 0 -15" fill={greenColor} />
        <path d="M0 -15 Q0 -45 2 -60 Q0 -40 0 -15" fill={greenColor} />
      </g>

      {/* Bâtiments / skyline */}
      <g>
        {/* Tour gauche */}
        <path d="M130 70 L130 150 L150 150 L150 95 L165 95 L165 150 L185 150 L185 70 Z" fill={greenColor} />

        {/* Coupole (Mosquée/Koutoubia stylisée) */}
        <path d="M215 70 Q215 50 235 50 Q255 50 255 70 L260 70 L260 90 L210 90 L210 70 Z" fill={greenColor} />
        <rect x="232" y="40" width="6" height="15" fill={greenColor} />
        <circle cx="235" cy="38" r="3" fill={greenColor} />

        {/* Bâtiment droit */}
        <path d="M275 60 L275 150 L295 150 L295 95 L310 95 L310 150 L330 150 L330 60 Z" fill={greenColor} />

        {/* Toit en A (maison centrale) */}
        <path d="M140 150 L200 100 L260 150 Z" fill={greenColor} />

        {/* Fenêtre maison */}
        <rect x="225" y="115" width="20" height="20" fill={goldColor} />
        <line x1="235" y1="115" x2="235" y2="135" stroke={greenColor} strokeWidth="1.5" />
        <line x1="225" y1="125" x2="245" y2="125" stroke={greenColor} strokeWidth="1.5" />

        {/* Lettre A dorée stylisée */}
        <path
          d="M75 180 L100 110 L125 180 M85 160 L115 160"
          fill="none"
          stroke={goldColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Texte AMANOUZ */}
      <text
        x="200"
        y="220"
        textAnchor="middle"
        fontFamily="Cinzel, serif"
        fontSize="38"
        fontWeight="500"
        letterSpacing="6"
        fill={greenColor}
      >
        AMANOUZ
      </text>

      {/* Lignes décoratives + GROUPEMENT */}
      <line x1="40" y1="245" x2="140" y2="245" stroke={goldColor} strokeWidth="1" />
      <line x1="260" y1="245" x2="360" y2="245" stroke={goldColor} strokeWidth="1" />
      <text
        x="200"
        y="252"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="16"
        fontWeight="400"
        letterSpacing="8"
        fill={goldColor}
      >
        GROUPEMENT
      </text>

      {/* MARRAKECH */}
      <line x1="100" y1="268" x2="150" y2="268" stroke={greenColor} strokeWidth="0.5" />
      <line x1="250" y1="268" x2="300" y2="268" stroke={greenColor} strokeWidth="0.5" />
      <text
        x="200"
        y="273"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="11"
        fontWeight="500"
        letterSpacing="6"
        fill={greenColor}
      >
        MARRAKECH
      </text>
    </svg>
  );
};

export default Logo;
