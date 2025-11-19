export function AgroDataLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Green mascot/plant character */}
      <g>
        {/* Leaf stem */}
        <path
          d="M100 140 Q95 100, 90 80 Q88 70, 85 60"
          stroke="#4A7C59"
          strokeWidth="4"
          fill="none"
        />
        
        {/* Left leaf */}
        <ellipse
          cx="70"
          cy="75"
          rx="20"
          ry="30"
          fill="#6B9E78"
          transform="rotate(-30 70 75)"
        />
        
        {/* Right leaf */}
        <ellipse
          cx="105"
          cy="65"
          rx="18"
          ry="28"
          fill="#7CB083"
          transform="rotate(20 105 65)"
        />
        
        {/* Top leaf */}
        <ellipse
          cx="88"
          cy="45"
          rx="15"
          ry="25"
          fill="#8BC995"
          transform="rotate(-5 88 45)"
        />
        
        {/* Main character body - cute round shape */}
        <circle
          cx="100"
          cy="140"
          r="35"
          fill="#7CB083"
        />
        
        {/* Character highlights */}
        <ellipse
          cx="90"
          cy="130"
          rx="8"
          ry="12"
          fill="#8BC995"
          opacity="0.6"
        />
        
        {/* Eyes */}
        <circle cx="90" cy="135" r="4" fill="#2C3E2C" />
        <circle cx="110" cy="135" r="4" fill="#2C3E2C" />
        
        {/* Eye highlights */}
        <circle cx="91" cy="134" r="1.5" fill="white" />
        <circle cx="111" cy="134" r="1.5" fill="white" />
        
        {/* Smile */}
        <path
          d="M 92 145 Q 100 150, 108 145"
          stroke="#2C3E2C"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Small arms */}
        <ellipse
          cx="70"
          cy="145"
          rx="8"
          ry="4"
          fill="#6B9E78"
        />
        <ellipse
          cx="130"
          cy="145"
          rx="8"
          ry="4"
          fill="#6B9E78"
        />
      </g>
      
      {/* Technology elements - circuit-like decoration */}
      <g opacity="0.3">
        <circle cx="145" cy="110" r="3" fill="#4A7C59" />
        <circle cx="155" cy="100" r="2" fill="#4A7C59" />
        <line x1="145" y1="110" x2="155" y2="100" stroke="#4A7C59" strokeWidth="1" />
        
        <circle cx="50" cy="115" r="3" fill="#4A7C59" />
        <circle cx="40" cy="105" r="2" fill="#4A7C59" />
        <line x1="50" y1="115" x2="40" y2="105" stroke="#4A7C59" strokeWidth="1" />
      </g>
    </svg>
  );
}
