import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showIcon?: boolean;
}

export default function Logo({ className = '', showIcon = true }: LogoProps) {
  return (
    <Link to="/" className={`flex items-center gap-3 group ${className}`}>
      {showIcon && (
        <div className="w-10 h-10 flex items-center justify-center">
          <svg viewBox="0 0 100 120" className="w-full h-full" fill="none">
            <path 
              d="M50 8C42 8 35 15 35 23C35 25 35 27 36 29L36 29C37 31 38 33 40 35L40 35C39 34 37 33 35 33C28 33 22 39 22 46L22 46C22 48 23 50 24 52L24 52C21 54 18 57 16 61L16 61C14 65 13 69 13 74L13 74C13 81 16 87 21 92L21 92C22 93 23 94 24 95L24 95L24 95C26 97 28 98 31 99L31 99C34 100 38 101 42 101L42 101L58 101C62 101 66 100 69 99L69 99C72 98 74 97 76 95L76 95L76 95C77 94 78 93 79 92L79 92C84 87 87 81 87 74L87 74C87 69 86 65 84 61L84 61C82 57 79 54 76 52L76 52C77 50 78 48 78 46L78 46C78 39 72 33 65 33L65 33C63 33 61 34 60 35L60 35C62 33 63 31 64 29L64 29C65 27 65 25 65 23L65 23C65 15 58 8 50 8L50 8ZM50 18C53 18 55 20 55 23C55 26 53 28 50 28C47 28 45 26 45 23C45 20 47 18 50 18ZM35 43C38 43 40 45 40 48C40 51 38 53 35 53C32 53 30 51 30 48C30 45 32 43 35 43ZM65 43C68 43 70 45 70 48C70 51 68 53 65 53C62 53 60 51 60 48C60 45 62 43 65 43ZM50 55L50 55C55 55 60 57 64 60L64 60C68 63 71 68 72 74L72 74C73 78 72 82 70 85L70 85C68 88 65 90 61 91L61 91L58 91L42 91L39 91C35 90 32 88 30 85L30 85C28 82 27 78 28 74L28 74C29 68 32 63 36 60L36 60C40 57 45 55 50 55L50 55Z" 
              fill="#720c17"
            />
          </svg>
        </div>
      )}
      <div className="text-2xl font-semibold tracking-tight">
        <span className="text-text-primary group-hover:text-white transition-colors duration-300">Chauff</span>
        <span className="text-accent-burgundy">it</span>
      </div>
    </Link>
  );
}