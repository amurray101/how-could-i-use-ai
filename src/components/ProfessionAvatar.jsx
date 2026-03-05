function FarmerAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Straw hat */}
      <ellipse cx="60" cy="38" rx="38" ry="8" fill="#D4A23A" />
      <path d="M32 38 C32 18, 88 18, 88 38" fill="#E8B84B" />
      <ellipse cx="60" cy="38" rx="28" ry="6" fill="#D4A23A" />
      <rect x="46" y="24" width="28" height="4" rx="2" fill="#C1922E" />

      {/* Head */}
      <circle cx="60" cy="52" r="18" fill="#F5D0A9" />
      {/* Eyes */}
      <circle cx="53" cy="50" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="50" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="49" r="0.8" fill="white" />
      <circle cx="68" cy="49" r="0.8" fill="white" />
      {/* Smile */}
      <path d="M54 57 Q60 62 66 57" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="48" cy="55" r="3" fill="#F0B090" opacity="0.6" />
      <circle cx="72" cy="55" r="3" fill="#F0B090" opacity="0.6" />

      {/* Neck */}
      <rect x="55" y="68" width="10" height="6" fill="#F5D0A9" />

      {/* Overalls body */}
      <rect x="38" y="74" width="44" height="42" rx="4" fill="#5B8A3C" />
      {/* Plaid shirt underneath */}
      <rect x="42" y="74" width="36" height="12" rx="2" fill="#C94C4C" />
      <line x1="50" y1="74" x2="50" y2="86" stroke="#A33A3A" strokeWidth="0.8" />
      <line x1="60" y1="74" x2="60" y2="86" stroke="#A33A3A" strokeWidth="0.8" />
      <line x1="70" y1="74" x2="70" y2="86" stroke="#A33A3A" strokeWidth="0.8" />
      {/* Overall straps */}
      <rect x="44" y="84" width="12" height="32" rx="2" fill="#4A7830" />
      <rect x="64" y="84" width="12" height="32" rx="2" fill="#4A7830" />
      {/* Overall bib */}
      <rect x="48" y="88" width="24" height="16" rx="2" fill="#4A7830" />
      {/* Bib pocket */}
      <rect x="54" y="92" width="12" height="8" rx="1" fill="#3D6825" stroke="#3D6825" strokeWidth="0.5" />

      {/* Arms */}
      <rect x="26" y="76" width="14" height="8" rx="4" fill="#C94C4C" />
      <rect x="80" y="76" width="14" height="8" rx="4" fill="#C94C4C" />
      {/* Hands */}
      <circle cx="24" cy="80" r="5" fill="#F5D0A9" />
      <circle cx="96" cy="80" r="5" fill="#F5D0A9" />

      {/* Pitchfork in right hand */}
      <rect x="94" y="40" width="3" height="50" rx="1" fill="#8B6914" />
      <path d="M90 42 L95.5 30 L101 42" stroke="#8B6914" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <line x1="95.5" y1="30" x2="95.5" y2="42" stroke="#8B6914" strokeWidth="2.5" strokeLinecap="round" />

      {/* Wheat in left hand */}
      <line x1="24" y1="78" x2="20" y2="40" stroke="#B8962E" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="18" cy="36" rx="3" ry="6" fill="#E8C84B" transform="rotate(-15 18 36)" />
      <ellipse cx="22" cy="32" rx="3" ry="6" fill="#E8C84B" transform="rotate(10 22 32)" />
      <ellipse cx="16" cy="28" rx="2.5" ry="5" fill="#E8C84B" transform="rotate(-20 16 28)" />

      {/* Boots */}
      <rect x="40" y="114" width="16" height="10" rx="3" fill="#6B4226" />
      <rect x="64" y="114" width="16" height="10" rx="3" fill="#6B4226" />
      <rect x="36" y="120" width="22" height="8" rx="4" fill="#5A3720" />
      <rect x="62" y="120" width="22" height="8" rx="4" fill="#5A3720" />
    </svg>
  );
}

function MarketerAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair */}
      <path d="M40 48 C40 28, 80 28, 80 48 L80 40 C80 24, 40 24, 40 40Z" fill="#4A2C17" />
      <ellipse cx="60" cy="35" rx="22" ry="14" fill="#4A2C17" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#D4956E" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D2016" />
      <circle cx="67" cy="48" r="2.5" fill="#2D2016" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Glasses */}
      <rect x="46" y="44" width="14" height="10" rx="5" stroke="#2D3142" strokeWidth="1.5" fill="none" />
      <rect x="62" y="44" width="14" height="10" rx="5" stroke="#2D3142" strokeWidth="1.5" fill="none" />
      <line x1="60" y1="48" x2="62" y2="48" stroke="#2D3142" strokeWidth="1.5" />
      {/* Smile */}
      <path d="M54 56 Q60 61 66 56" stroke="#2D2016" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="48" cy="54" r="3" fill="#C08060" opacity="0.5" />
      <circle cx="72" cy="54" r="3" fill="#C08060" opacity="0.5" />

      {/* Hair sides */}
      <path d="M42 42 C38 42, 38 55, 42 55" fill="#4A2C17" />
      <path d="M78 42 C82 42, 82 55, 78 55" fill="#4A2C17" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#D4956E" />

      {/* Blazer */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#C17749" />
      {/* Shirt / T-shirt underneath */}
      <path d="M50 72 L60 82 L70 72" fill="white" />
      {/* Blazer lapels */}
      <path d="M50 72 L55 88 L48 88 Z" fill="#A86238" />
      <path d="M70 72 L65 88 L72 88 Z" fill="#A86238" />
      {/* Button */}
      <circle cx="60" cy="96" r="2" fill="#A86238" />

      {/* Arms */}
      <rect x="26" y="74" width="14" height="8" rx="4" fill="#C17749" />
      <rect x="80" y="74" width="14" height="8" rx="4" fill="#C17749" />
      {/* Hands */}
      <circle cx="24" cy="78" r="5" fill="#D4956E" />
      <circle cx="96" cy="78" r="5" fill="#D4956E" />

      {/* Megaphone in right hand */}
      <g transform="translate(92, 58) rotate(25)">
        <rect x="0" y="-3" width="16" height="6" rx="1" fill="#E8564D" />
        <path d="M16 -8 L16 8 L28 14 L28 -14 Z" fill="#E8564D" />
        <rect x="28" y="-15" width="2" height="30" rx="1" fill="#C94040" />
        {/* Sound waves */}
        <path d="M32 -8 Q38 0 32 8" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7" />
        <path d="M36 -12 Q44 0 36 12" stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
      </g>

      {/* Phone in left hand */}
      <rect x="14" y="68" width="12" height="20" rx="2" fill="#2D3142" />
      <rect x="15.5" y="71" width="9" height="14" rx="1" fill="#6BA3D6" />
      {/* Chart bars on phone */}
      <rect x="17" y="80" width="2" height="4" fill="#4CAF50" />
      <rect x="20" y="78" width="2" height="6" fill="#4CAF50" />
      <rect x="23" y="76" width="2" height="8" fill="#4CAF50" />

      {/* Pants */}
      <rect x="42" y="112" width="16" height="16" rx="2" fill="#2D3142" />
      <rect x="62" y="112" width="16" height="16" rx="2" fill="#2D3142" />

      {/* Shoes */}
      <rect x="40" y="126" width="20" height="6" rx="3" fill="#1A1A2E" />
      <rect x="62" y="126" width="20" height="6" rx="3" fill="#1A1A2E" />
    </svg>
  );
}

function RealEstateAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair */}
      <path d="M38 46 C38 26, 82 26, 82 46" fill="#1A1A2E" />
      <ellipse cx="60" cy="34" rx="24" ry="14" fill="#1A1A2E" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#E8C4A0" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D3142" />
      <circle cx="67" cy="48" r="2.5" fill="#2D3142" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Confident smile */}
      <path d="M53 56 Q60 62 67 56" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Teeth hint */}
      <path d="M55 57 Q60 60 65 57" fill="white" />
      {/* Cheeks */}
      <circle cx="47" cy="54" r="3" fill="#D4A880" opacity="0.5" />
      <circle cx="73" cy="54" r="3" fill="#D4A880" opacity="0.5" />

      {/* Hair sides - styled */}
      <path d="M42 40 C36 42, 38 56, 42 52" fill="#1A1A2E" />
      <path d="M78 40 C84 42, 82 56, 78 52" fill="#1A1A2E" />
      {/* Hair part */}
      <path d="M52 28 Q60 26, 68 30" stroke="#2A2A3E" strokeWidth="1" fill="none" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#E8C4A0" />

      {/* Blazer */}
      <rect x="36" y="72" width="48" height="44" rx="4" fill="#3D6B8E" />
      {/* White shirt underneath */}
      <path d="M50 72 L60 84 L70 72" fill="white" />
      <rect x="57" y="84" width="6" height="20" fill="white" />
      {/* Blazer lapels */}
      <path d="M50 72 L54 90 L44 90 Z" fill="#2E5470" />
      <path d="M70 72 L66 90 L76 90 Z" fill="#2E5470" />
      {/* Pocket square */}
      <path d="M72 82 L78 80 L78 86 Z" fill="#C17749" />
      {/* Buttons */}
      <circle cx="60" cy="96" r="1.5" fill="#2E5470" />
      <circle cx="60" cy="102" r="1.5" fill="#2E5470" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#3D6B8E" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#3D6B8E" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#E8C4A0" />
      <circle cx="98" cy="78" r="5" fill="#E8C4A0" />

      {/* Keys in left hand */}
      <g transform="translate(12, 72)">
        <circle cx="8" cy="4" r="5" stroke="#D4A23A" strokeWidth="2" fill="none" />
        <rect x="12" y="2" width="10" height="3" rx="1" fill="#D4A23A" />
        <rect x="18" y="5" width="4" height="6" rx="1" fill="#D4A23A" />
        <rect x="14" y="5" width="3" height="4" rx="1" fill="#D4A23A" />
      </g>

      {/* House/SOLD sign in right hand */}
      <g transform="translate(90, 38)">
        <rect x="0" y="0" width="3" height="48" rx="1" fill="#6B4226" />
        {/* Sign board */}
        <rect x="-10" y="0" width="24" height="18" rx="2" fill="white" stroke="#C94040" strokeWidth="1.5" />
        {/* House icon on sign */}
        <path d="M-2 10 L2 6 L6 10 L6 14 L-2 14 Z" fill="#3D6B8E" />
        <path d="M-3 10 L2 5 L7 10" stroke="#3D6B8E" strokeWidth="1.5" fill="none" />
        {/* SOLD text */}
        <text x="2" y="24" fontSize="5" fontWeight="bold" fill="#C94040" textAnchor="middle" fontFamily="sans-serif">SOLD</text>
      </g>

      {/* Pants */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#2D3142" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#2D3142" />

      {/* Dress shoes */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="#3D2517" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="#3D2517" />
    </svg>
  );
}

function InvestorAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - slicked back */}
      <path d="M38 48 C38 26, 82 26, 82 48" fill="#2A2016" />
      <ellipse cx="60" cy="34" rx="23" ry="13" fill="#2A2016" />
      <path d="M40 40 C38 34, 42 28, 60 28 C78 28, 82 34, 80 40" fill="#2A2016" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes - slightly narrower, analytical */}
      <ellipse cx="53" cy="48" rx="2.5" ry="2" fill="#2D3142" />
      <ellipse cx="67" cy="48" rx="2.5" ry="2" fill="#2D3142" />
      {/* Eye shine */}
      <circle cx="54" cy="47.5" r="0.8" fill="white" />
      <circle cx="68" cy="47.5" r="0.8" fill="white" />
      {/* Eyebrows - slightly furrowed for intensity */}
      <line x1="49" y1="43" x2="56" y2="44" stroke="#2A2016" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="64" y1="44" x2="71" y2="43" stroke="#2A2016" strokeWidth="1.2" strokeLinecap="round" />
      {/* Slight confident smirk */}
      <path d="M54 56 Q60 60 67 55" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="47" cy="54" r="3" fill="#E0B898" opacity="0.5" />
      <circle cx="73" cy="54" r="3" fill="#E0B898" opacity="0.5" />

      {/* Hair sides */}
      <path d="M42 42 C38 40, 38 50, 42 50" fill="#2A2016" />
      <path d="M78 42 C82 40, 82 50, 78 50" fill="#2A2016" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Suit jacket */}
      <rect x="34" y="72" width="52" height="44" rx="4" fill="#2D3142" />
      {/* White shirt */}
      <path d="M50 72 L60 84 L70 72" fill="white" />
      <rect x="57" y="84" width="6" height="24" fill="white" />
      {/* Suit lapels */}
      <path d="M50 72 L54 92 L42 92 Z" fill="#1F2233" />
      <path d="M70 72 L66 92 L78 92 Z" fill="#1F2233" />
      {/* Tie */}
      <path d="M58 78 L60 74 L62 78 L60 108 Z" fill="#6B4C82" />
      <path d="M58.5 78 L60 75 L61.5 78" fill="#8E6BA8" />
      {/* Tie clip */}
      <rect x="58.5" y="88" width="3" height="1.5" rx="0.5" fill="#D4A23A" />
      {/* Pocket square */}
      <path d="M42 82 L46 80 L46 86 Z" fill="#8E6BA8" />
      {/* Buttons */}
      <circle cx="56" cy="96" r="1.2" fill="#1F2233" />
      <circle cx="56" cy="102" r="1.2" fill="#1F2233" />

      {/* Arms */}
      <rect x="22" y="74" width="14" height="8" rx="4" fill="#2D3142" />
      <rect x="84" y="74" width="14" height="8" rx="4" fill="#2D3142" />
      {/* Cuffs */}
      <rect x="22" y="78" width="6" height="3" rx="1" fill="white" />
      <rect x="92" y="78" width="6" height="3" rx="1" fill="white" />
      {/* Hands */}
      <circle cx="20" cy="80" r="5" fill="#F0D0B0" />
      <circle cx="100" cy="80" r="5" fill="#F0D0B0" />

      {/* Stock chart in right hand */}
      <g transform="translate(92, 42)">
        <rect x="-4" y="-2" width="24" height="34" rx="2" fill="white" stroke="#E0E0E0" strokeWidth="1" />
        {/* Grid lines */}
        <line x1="-2" y1="6" x2="18" y2="6" stroke="#F0F0F0" strokeWidth="0.5" />
        <line x1="-2" y1="14" x2="18" y2="14" stroke="#F0F0F0" strokeWidth="0.5" />
        <line x1="-2" y1="22" x2="18" y2="22" stroke="#F0F0F0" strokeWidth="0.5" />
        {/* Green stock line going UP */}
        <polyline points="0,24 4,20 7,22 10,16 13,12 16,4" stroke="#4CAF50" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* Area fill under line */}
        <polygon points="0,24 4,20 7,22 10,16 13,12 16,4 16,28 0,28" fill="#4CAF50" opacity="0.15" />
        {/* Arrow up */}
        <polygon points="15,2 18,6 15.5,5 16,8 14,5 12,6" fill="#4CAF50" />
      </g>

      {/* Coffee cup in left hand */}
      <g transform="translate(6, 70)">
        <rect x="2" y="2" width="12" height="14" rx="2" fill="white" stroke="#D0D0D0" strokeWidth="1" />
        <path d="M14 6 Q20 6, 20 10 Q20 14, 14 14" stroke="#D0D0D0" strokeWidth="1" fill="none" />
        {/* Steam */}
        <path d="M6 0 Q8 -4, 6 -6" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        <path d="M10 0 Q12 -4, 10 -6" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        {/* Coffee color */}
        <rect x="3.5" y="4" width="9" height="10" rx="1" fill="#6B4226" opacity="0.3" />
      </g>

      {/* Dress pants */}
      <rect x="38" y="112" width="20" height="16" rx="2" fill="#1F2233" />
      <rect x="62" y="112" width="20" height="16" rx="2" fill="#1F2233" />
      {/* Pant crease */}
      <line x1="48" y1="113" x2="48" y2="126" stroke="#161825" strokeWidth="0.5" />
      <line x1="72" y1="113" x2="72" y2="126" stroke="#161825" strokeWidth="0.5" />

      {/* Oxford shoes */}
      <rect x="36" y="126" width="24" height="6" rx="3" fill="#1A1410" />
      <rect x="62" y="126" width="24" height="6" rx="3" fill="#1A1410" />
    </svg>
  );
}

function ConstructionManagerAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hard hat */}
      <ellipse cx="60" cy="40" rx="30" ry="7" fill="#E8A020" />
      <path d="M34 40 C34 22, 86 22, 86 40" fill="#F5B731" />
      <ellipse cx="60" cy="40" rx="24" ry="5" fill="#E8A020" />
      {/* Hard hat brim highlight */}
      <rect x="44" y="26" width="32" height="3" rx="1.5" fill="#D4900E" />
      {/* Hair peeking out */}
      <path d="M40 40 C40 38, 42 36, 44 40" fill="#5C3A1E" />
      <path d="M76 40 C78 36, 80 38, 80 40" fill="#5C3A1E" />

      {/* Head */}
      <circle cx="60" cy="52" r="18" fill="#F0D0B0" />
      {/* Eyes */}
      <circle cx="53" cy="50" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="50" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="49" r="0.8" fill="white" />
      <circle cx="68" cy="49" r="0.8" fill="white" />
      {/* Smile */}
      <path d="M54 57 Q60 62 66 57" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="48" cy="55" r="3" fill="#E0B898" opacity="0.5" />
      <circle cx="72" cy="55" r="3" fill="#E0B898" opacity="0.5" />

      {/* Neck */}
      <rect x="55" y="68" width="10" height="6" fill="#F0D0B0" />

      {/* Work shirt */}
      <rect x="38" y="74" width="44" height="42" rx="4" fill="#4A6FA5" />
      {/* Shirt collar */}
      <path d="M50 74 L56 80 L60 76 L64 80 L70 74" fill="#3D5F8E" />
      {/* High-vis vest */}
      <rect x="40" y="80" width="16" height="36" rx="2" fill="#F5C731" />
      <rect x="64" y="80" width="16" height="36" rx="2" fill="#F5C731" />
      {/* Vest center */}
      <rect x="52" y="86" width="16" height="30" rx="2" fill="#F5C731" />
      {/* Reflective stripes */}
      <rect x="40" y="92" width="40" height="3" rx="1" fill="#E8E8E8" opacity="0.9" />
      <rect x="40" y="102" width="40" height="3" rx="1" fill="#E8E8E8" opacity="0.9" />
      {/* Vest V-neck */}
      <path d="M52 80 L60 92 L68 80" fill="#4A6FA5" />

      {/* Arms */}
      <rect x="26" y="76" width="14" height="8" rx="4" fill="#4A6FA5" />
      <rect x="80" y="76" width="14" height="8" rx="4" fill="#4A6FA5" />
      {/* Hands */}
      <circle cx="24" cy="80" r="5" fill="#F0D0B0" />
      <circle cx="96" cy="80" r="5" fill="#F0D0B0" />

      {/* Clipboard in left hand */}
      <g transform="translate(8, 62)">
        <rect x="2" y="0" width="18" height="24" rx="2" fill="#8B6914" />
        <rect x="4" y="4" width="14" height="18" rx="1" fill="white" />
        {/* Clip */}
        <rect x="7" y="-2" width="8" height="5" rx="1.5" fill="#A0A0A0" />
        {/* Lines on paper */}
        <line x1="6" y1="8" x2="16" y2="8" stroke="#D0D0D0" strokeWidth="0.8" />
        <line x1="6" y1="11" x2="16" y2="11" stroke="#D0D0D0" strokeWidth="0.8" />
        <line x1="6" y1="14" x2="14" y2="14" stroke="#D0D0D0" strokeWidth="0.8" />
        {/* Checkmarks */}
        <path d="M5 8 L6 9 L8 6" stroke="#4CAF50" strokeWidth="0.8" fill="none" />
        <path d="M5 11 L6 12 L8 9" stroke="#4CAF50" strokeWidth="0.8" fill="none" />
      </g>

      {/* Walkie-talkie in right hand */}
      <g transform="translate(90, 56)">
        <rect x="0" y="0" width="10" height="28" rx="2" fill="#2D3142" />
        {/* Antenna */}
        <rect x="3" y="-10" width="2.5" height="12" rx="1" fill="#1A1A2E" />
        <circle cx="4.25" cy="-10" r="1.5" fill="#1A1A2E" />
        {/* Screen */}
        <rect x="2" y="4" width="6" height="4" rx="0.5" fill="#6BA3D6" />
        {/* Speaker grille */}
        <line x1="2" y1="10" x2="8" y2="10" stroke="#4A4A5E" strokeWidth="0.6" />
        <line x1="2" y1="12" x2="8" y2="12" stroke="#4A4A5E" strokeWidth="0.6" />
        <line x1="2" y1="14" x2="8" y2="14" stroke="#4A4A5E" strokeWidth="0.6" />
        {/* Button */}
        <circle cx="5" cy="20" r="2" fill="#4A4A5E" />
      </g>

      {/* Pants */}
      <rect x="42" y="114" width="16" height="14" rx="2" fill="#3D3125" />
      <rect x="62" y="114" width="16" height="14" rx="2" fill="#3D3125" />

      {/* Sturdy boots */}
      <rect x="38" y="124" width="22" height="8" rx="3" fill="#5A3720" />
      <rect x="60" y="124" width="22" height="8" rx="3" fill="#5A3720" />
      {/* Boot soles */}
      <rect x="36" y="128" width="24" height="4" rx="2" fill="#3D2517" />
      <rect x="60" y="128" width="24" height="4" rx="2" fill="#3D2517" />
    </svg>
  );
}

function ArchitectAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair */}
      <path d="M38 46 C38 26, 82 26, 82 46" fill="#2D2016" />
      <ellipse cx="60" cy="34" rx="24" ry="14" fill="#2D2016" />
      {/* Hair styled with part */}
      <path d="M44 30 Q60 24, 76 32" stroke="#3D3026" strokeWidth="1" fill="none" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D2016" />
      <circle cx="67" cy="48" r="2.5" fill="#2D2016" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Designer glasses - round */}
      <circle cx="53" cy="48" r="7" stroke="#2D3142" strokeWidth="1.5" fill="none" />
      <circle cx="67" cy="48" r="7" stroke="#2D3142" strokeWidth="1.5" fill="none" />
      <line x1="60" y1="48" x2="60" y2="48" stroke="#2D3142" strokeWidth="1.5" />
      <path d="M60 48 Q60 46 60 48" stroke="#2D3142" strokeWidth="1.5" />
      <line x1="46" y1="46" x2="42" y2="44" stroke="#2D3142" strokeWidth="1.2" />
      <line x1="74" y1="46" x2="78" y2="44" stroke="#2D3142" strokeWidth="1.2" />
      {/* Bridge */}
      <path d="M60 47 Q60 45 60 47" stroke="#2D3142" strokeWidth="1.5" />
      <line x1="60" y1="46" x2="60" y2="48" stroke="#2D3142" strokeWidth="1.5" />
      {/* Thoughtful smile */}
      <path d="M54 57 Q60 61 66 57" stroke="#2D2016" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="47" cy="54" r="3" fill="#E0B898" opacity="0.5" />
      <circle cx="73" cy="54" r="3" fill="#E0B898" opacity="0.5" />

      {/* Hair sides */}
      <path d="M42 40 C36 40, 38 54, 42 52" fill="#2D2016" />
      <path d="M78 40 C84 40, 82 54, 78 52" fill="#2D2016" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Black turtleneck */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#1A1A2E" />
      {/* Turtleneck collar */}
      <rect x="48" y="68" width="24" height="8" rx="4" fill="#1A1A2E" />
      <ellipse cx="60" cy="68" rx="12" ry="4" fill="#252538" />
      {/* Blazer over turtleneck */}
      <rect x="36" y="80" width="14" height="36" rx="2" fill="#4A4A5E" />
      <rect x="70" y="80" width="14" height="36" rx="2" fill="#4A4A5E" />
      {/* Blazer lapels */}
      <path d="M50 76 L54 96 L42 96 Z" fill="#4A4A5E" />
      <path d="M70 76 L66 96 L78 96 Z" fill="#4A4A5E" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#4A4A5E" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#4A4A5E" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="98" cy="78" r="5" fill="#F0D0B0" />

      {/* Rolled blueprints in left hand */}
      <g transform="translate(10, 50)">
        <rect x="2" y="0" width="8" height="36" rx="4" fill="#4A90C4" />
        <ellipse cx="6" cy="0" rx="4" ry="2" fill="#5BA0D4" />
        <ellipse cx="6" cy="36" rx="4" ry="2" fill="#3A80B4" />
        {/* Blueprint lines peeking out */}
        <line x1="4" y1="2" x2="4" y2="6" stroke="white" strokeWidth="0.5" opacity="0.6" />
        <line x1="8" y1="2" x2="8" y2="6" stroke="white" strokeWidth="0.5" opacity="0.6" />
        {/* Rubber band */}
        <rect x="1" y="16" width="10" height="2" rx="1" fill="#C94040" opacity="0.7" />
      </g>

      {/* Pencil/drafting tool in right hand */}
      <g transform="translate(94, 44)">
        {/* Pencil body */}
        <rect x="0" y="0" width="4" height="36" rx="1" fill="#E8C84B" />
        {/* Pencil tip */}
        <polygon points="0,36 4,36 2,44" fill="#F5D0A9" />
        <polygon points="1,40 3,40 2,44" fill="#2D2016" />
        {/* Eraser */}
        <rect x="-0.5" y="-2" width="5" height="4" rx="1" fill="#E8908E" />
        {/* Metal band */}
        <rect x="-0.5" y="2" width="5" height="2" rx="0.5" fill="#A0A0A0" />
      </g>

      {/* Slim pants */}
      <rect x="42" y="112" width="16" height="16" rx="2" fill="#2D3142" />
      <rect x="62" y="112" width="16" height="16" rx="2" fill="#2D3142" />

      {/* Chelsea boots */}
      <rect x="40" y="126" width="20" height="6" rx="3" fill="#3D2517" />
      <rect x="62" y="126" width="20" height="6" rx="3" fill="#3D2517" />
      {/* Boot detail */}
      <rect x="44" y="126" width="4" height="4" rx="1" fill="#5A3720" />
      <rect x="74" y="126" width="4" height="4" rx="1" fill="#5A3720" />
    </svg>
  );
}

function FunctionalMedicineAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair */}
      <path d="M38 46 C38 26, 82 26, 82 46" fill="#3A2A1A" />
      <ellipse cx="60" cy="34" rx="24" ry="14" fill="#3A2A1A" />
      {/* Soft wave */}
      <path d="M44 30 Q52 24, 60 28 Q68 24, 76 30" stroke="#4A3A2A" strokeWidth="1" fill="none" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes - warm, approachable */}
      <circle cx="53" cy="48" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="48" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Warm smile */}
      <path d="M53 56 Q60 62 67 56" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Teeth hint */}
      <path d="M55 57 Q60 60 65 57" fill="white" />
      {/* Cheeks - warm, approachable */}
      <circle cx="47" cy="54" r="3" fill="#E0B898" opacity="0.6" />
      <circle cx="73" cy="54" r="3" fill="#E0B898" opacity="0.6" />

      {/* Hair sides */}
      <path d="M42 40 C36 40, 38 54, 42 52" fill="#3A2A1A" />
      <path d="M78 40 C84 40, 82 54, 78 52" fill="#3A2A1A" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Business casual shirt underneath */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#5B8A9E" />
      {/* Shirt collar */}
      <path d="M50 72 L56 78 L60 74 L64 78 L70 72" fill="#4A7A8E" />
      {/* White lab coat */}
      <rect x="34" y="76" width="14" height="40" rx="2" fill="white" />
      <rect x="72" y="76" width="14" height="40" rx="2" fill="white" />
      {/* Lab coat lapels */}
      <path d="M48 72 L52 92 L38 92 Z" fill="white" />
      <path d="M72 72 L68 92 L82 92 Z" fill="white" />
      {/* Lab coat pockets */}
      <rect x="36" y="98" width="10" height="8" rx="1" fill="#F0F0F0" stroke="#E0E0E0" strokeWidth="0.5" />
      <rect x="74" y="98" width="10" height="8" rx="1" fill="#F0F0F0" stroke="#E0E0E0" strokeWidth="0.5" />
      {/* Coat buttons */}
      <circle cx="60" cy="88" r="1.5" fill="#D0D0D0" />
      <circle cx="60" cy="96" r="1.5" fill="#D0D0D0" />

      {/* Arms */}
      <rect x="22" y="74" width="14" height="8" rx="4" fill="white" />
      <rect x="84" y="74" width="14" height="8" rx="4" fill="white" />
      {/* Hands */}
      <circle cx="20" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="100" cy="78" r="5" fill="#F0D0B0" />

      {/* Clipboard in left hand */}
      <g transform="translate(4, 60)">
        <rect x="2" y="0" width="18" height="24" rx="2" fill="#8B6914" />
        <rect x="4" y="4" width="14" height="18" rx="1" fill="white" />
        {/* Clip */}
        <rect x="7" y="-2" width="8" height="5" rx="1.5" fill="#A0A0A0" />
        {/* Lines on paper */}
        <line x1="6" y1="8" x2="16" y2="8" stroke="#D0D0D0" strokeWidth="0.8" />
        <line x1="6" y1="11" x2="16" y2="11" stroke="#D0D0D0" strokeWidth="0.8" />
        <line x1="6" y1="14" x2="14" y2="14" stroke="#D0D0D0" strokeWidth="0.8" />
        <line x1="6" y1="17" x2="12" y2="17" stroke="#D0D0D0" strokeWidth="0.8" />
      </g>

      {/* Herb/leaf in right hand */}
      <g transform="translate(96, 54)">
        {/* Stem */}
        <line x1="4" y1="28" x2="6" y2="6" stroke="#4CAF50" strokeWidth="1.5" strokeLinecap="round" />
        {/* Leaves */}
        <ellipse cx="2" cy="10" rx="5" ry="3" fill="#66BB6A" transform="rotate(-30 2 10)" />
        <ellipse cx="10" cy="14" rx="5" ry="3" fill="#66BB6A" transform="rotate(30 10 14)" />
        <ellipse cx="3" cy="18" rx="4.5" ry="2.5" fill="#4CAF50" transform="rotate(-25 3 18)" />
        <ellipse cx="9" cy="8" rx="4" ry="2.5" fill="#4CAF50" transform="rotate(20 9 8)" />
        {/* Top leaf */}
        <ellipse cx="6" cy="4" rx="3.5" ry="4" fill="#81C784" transform="rotate(5 6 4)" />
        {/* Leaf veins */}
        <line x1="6" y1="2" x2="6" y2="7" stroke="#388E3C" strokeWidth="0.4" />
      </g>

      {/* Dress pants */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#3D3142" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#3D3142" />

      {/* Dress shoes */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="#3D2517" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="#3D2517" />
    </svg>
  );
}

function PilatesOwnerAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - high ponytail */}
      <path d="M40 46 C40 28, 80 28, 80 46" fill="#5C3A1E" />
      <ellipse cx="60" cy="36" rx="22" ry="13" fill="#5C3A1E" />
      {/* Ponytail */}
      <circle cx="60" cy="26" r="6" fill="#5C3A1E" />
      {/* Hair tie */}
      <ellipse cx="60" cy="22" rx="3" ry="2" fill="#C94040" />
      {/* Ponytail flowing back */}
      <path d="M58 20 Q52 8, 48 16 Q44 24, 48 20" fill="#5C3A1E" />
      <path d="M62 20 Q56 6, 50 12" stroke="#5C3A1E" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M56 18 Q50 10, 44 18" stroke="#6D4A2E" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes - energetic */}
      <circle cx="53" cy="48" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="48" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Energetic big smile */}
      <path d="M52 56 Q60 64 68 56" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Teeth */}
      <path d="M54 57 Q60 62 66 57" fill="white" />
      {/* Cheeks - rosy, fit */}
      <circle cx="47" cy="54" r="3" fill="#E0B898" opacity="0.7" />
      <circle cx="73" cy="54" r="3" fill="#E0B898" opacity="0.7" />

      {/* Hair sides - slicked back */}
      <path d="M42 42 C38 38, 40 48, 42 46" fill="#5C3A1E" />
      <path d="M78 42 C82 38, 80 48, 78 46" fill="#5C3A1E" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Fitted athletic top */}
      <rect x="40" y="72" width="40" height="34" rx="4" fill="#6A4C93" />
      {/* Top neckline - scoop */}
      <ellipse cx="60" cy="74" rx="14" ry="4" fill="#F0D0B0" />
      <ellipse cx="60" cy="74" rx="12" ry="3" fill="#6A4C93" />
      {/* Athletic detail - stripe */}
      <rect x="42" y="86" width="36" height="2" rx="1" fill="#7B5CA8" opacity="0.7" />
      {/* Brand logo hint */}
      <circle cx="60" cy="80" r="3" stroke="#7B5CA8" strokeWidth="0.8" fill="none" opacity="0.6" />

      {/* Arms */}
      <rect x="28" y="74" width="14" height="8" rx="4" fill="#6A4C93" />
      <rect x="78" y="74" width="14" height="8" rx="4" fill="#6A4C93" />
      {/* Hands */}
      <circle cx="26" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="94" cy="78" r="5" fill="#F0D0B0" />

      {/* Yoga mat rolled under left arm */}
      <g transform="translate(6, 68)">
        <rect x="0" y="0" width="24" height="10" rx="5" fill="#9C27B0" />
        <ellipse cx="0" cy="5" rx="5" ry="5" fill="#AB47BC" />
        <ellipse cx="24" cy="5" rx="5" ry="5" fill="#8E24AA" />
        {/* Mat spiral on end */}
        <circle cx="0" cy="5" r="3.5" stroke="#CE93D8" strokeWidth="0.5" fill="none" />
        <circle cx="0" cy="5" r="2" stroke="#CE93D8" strokeWidth="0.5" fill="none" />
        <circle cx="0" cy="5" r="1" fill="#CE93D8" />
      </g>

      {/* Leggings */}
      <rect x="42" y="104" width="16" height="26" rx="2" fill="#2D2042" />
      <rect x="62" y="104" width="16" height="26" rx="2" fill="#2D2042" />
      {/* Legging detail - side stripe */}
      <rect x="42" y="104" width="2" height="26" rx="1" fill="#6A4C93" opacity="0.5" />
      <rect x="76" y="104" width="2" height="26" rx="1" fill="#6A4C93" opacity="0.5" />

      {/* Athletic shoes */}
      <rect x="38" y="128" width="22" height="6" rx="3" fill="#E8E8E8" />
      <rect x="60" y="128" width="22" height="6" rx="3" fill="#E8E8E8" />
      {/* Shoe accent */}
      <rect x="40" y="129" width="8" height="3" rx="1.5" fill="#6A4C93" />
      <rect x="72" y="129" width="8" height="3" rx="1.5" fill="#6A4C93" />
      {/* Sole */}
      <rect x="38" y="132" width="22" height="2" rx="1" fill="#A0A0A0" />
      <rect x="60" y="132" width="22" height="2" rx="1" fill="#A0A0A0" />
    </svg>
  );
}

function ElementaryTeacherAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - bun on top */}
      <circle cx="60" cy="24" r="10" fill="#5C3A1E" />
      {/* Hair base */}
      <path d="M38 48 C38 28, 82 28, 82 48" fill="#5C3A1E" />
      <ellipse cx="60" cy="35" rx="23" ry="14" fill="#5C3A1E" />
      {/* Hair sides - framing face */}
      <path d="M42 40 C36 42, 38 56, 43 54" fill="#5C3A1E" />
      <path d="M78 40 C84 42, 82 56, 77 54" fill="#5C3A1E" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F5D0A9" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="48" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Warm smile */}
      <path d="M53 56 Q60 62 67 56" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Teeth hint */}
      <path d="M55 57 Q60 60 65 57" fill="white" />
      {/* Cheeks - warm rosy */}
      <circle cx="47" cy="54" r="3.5" fill="#F0B090" opacity="0.6" />
      <circle cx="73" cy="54" r="3.5" fill="#F0B090" opacity="0.6" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F5D0A9" />

      {/* Blouse */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#E8E4DE" />
      {/* Blouse collar */}
      <path d="M50 72 L60 80 L70 72" fill="white" />
      {/* Cardigan */}
      <rect x="36" y="72" width="16" height="44" rx="3" fill="#7B4B6A" />
      <rect x="68" y="72" width="16" height="44" rx="3" fill="#7B4B6A" />
      {/* Cardigan edges */}
      <rect x="48" y="72" width="4" height="44" fill="#7B4B6A" opacity="0.6" />
      <rect x="68" y="72" width="4" height="44" fill="#7B4B6A" opacity="0.6" />
      {/* Cardigan buttons */}
      <circle cx="60" cy="88" r="1.5" fill="#5C3650" />
      <circle cx="60" cy="96" r="1.5" fill="#5C3650" />
      <circle cx="60" cy="104" r="1.5" fill="#5C3650" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#7B4B6A" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#7B4B6A" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#F5D0A9" />
      <circle cx="98" cy="78" r="5" fill="#F5D0A9" />

      {/* Apple in left hand */}
      <g transform="translate(12, 64)">
        <circle cx="8" cy="8" r="7" fill="#C94040" />
        {/* Apple highlight */}
        <ellipse cx="6" cy="5" rx="3" ry="2" fill="#E05555" opacity="0.6" />
        {/* Apple stem */}
        <rect x="7" y="0" width="1.5" height="4" rx="0.5" fill="#5A3720" />
        {/* Apple leaf */}
        <ellipse cx="11" cy="2" rx="3" ry="1.5" fill="#4CAF50" transform="rotate(20 11 2)" />
      </g>

      {/* Book in right hand */}
      <g transform="translate(90, 60)">
        <rect x="0" y="0" width="18" height="24" rx="2" fill="#3D6B8E" />
        <rect x="2" y="2" width="14" height="20" rx="1" fill="#4A8AB5" />
        {/* Book spine */}
        <rect x="0" y="0" width="3" height="24" rx="1" fill="#2E5470" />
        {/* Book lines */}
        <line x1="5" y1="8" x2="14" y2="8" stroke="white" strokeWidth="0.8" opacity="0.6" />
        <line x1="5" y1="11" x2="14" y2="11" stroke="white" strokeWidth="0.8" opacity="0.6" />
        <line x1="5" y1="14" x2="12" y2="14" stroke="white" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* Skirt */}
      <path d="M38 114 L34 130 L86 130 L82 114 Z" fill="#4A6741" />

      {/* Shoes */}
      <rect x="38" y="126" width="20" height="6" rx="3" fill="#5A3720" />
      <rect x="62" y="126" width="20" height="6" rx="3" fill="#5A3720" />
    </svg>
  );
}

function EconProfessorAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - gray/silver */}
      <path d="M38 48 C38 26, 82 26, 82 48" fill="#8C8C8C" />
      <ellipse cx="60" cy="34" rx="23" ry="14" fill="#8C8C8C" />
      {/* Hair sides */}
      <path d="M42 40 C37 40, 37 54, 42 52" fill="#8C8C8C" />
      <path d="M78 40 C83 40, 83 54, 78 52" fill="#8C8C8C" />
      {/* Hair part */}
      <path d="M50 26 Q60 24, 70 28" stroke="#7A7A7A" strokeWidth="1" fill="none" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Beard stubble */}
      <ellipse cx="60" cy="60" rx="12" ry="6" fill="#B0B0B0" opacity="0.2" />
      {/* Eyes */}
      <ellipse cx="53" cy="48" rx="2.5" ry="2" fill="#2D3142" />
      <ellipse cx="67" cy="48" rx="2.5" ry="2" fill="#2D3142" />
      {/* Eye shine */}
      <circle cx="54" cy="47.5" r="0.8" fill="white" />
      <circle cx="68" cy="47.5" r="0.8" fill="white" />
      {/* Glasses */}
      <rect x="46" y="44" width="14" height="10" rx="5" stroke="#6B5B3A" strokeWidth="1.5" fill="none" />
      <rect x="62" y="44" width="14" height="10" rx="5" stroke="#6B5B3A" strokeWidth="1.5" fill="none" />
      <line x1="60" y1="48" x2="62" y2="48" stroke="#6B5B3A" strokeWidth="1.5" />
      {/* Eyebrows */}
      <line x1="49" y1="42" x2="56" y2="43" stroke="#8C8C8C" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="64" y1="43" x2="71" y2="42" stroke="#8C8C8C" strokeWidth="1.2" strokeLinecap="round" />
      {/* Slight knowing smile */}
      <path d="M54 56 Q60 60 66 56" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="47" cy="54" r="3" fill="#E0B898" opacity="0.4" />
      <circle cx="73" cy="54" r="3" fill="#E0B898" opacity="0.4" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Tweed jacket */}
      <rect x="36" y="72" width="48" height="44" rx="4" fill="#8B7355" />
      {/* Tweed texture dots */}
      <circle cx="44" cy="82" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="50" cy="86" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="56" cy="82" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="64" cy="86" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="70" cy="82" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="76" cy="86" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="44" cy="94" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="50" cy="98" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="70" cy="94" r="0.8" fill="#7A6348" opacity="0.5" />
      <circle cx="76" cy="98" r="0.8" fill="#7A6348" opacity="0.5" />
      {/* Shirt underneath */}
      <path d="M50 72 L60 82 L70 72" fill="#E8E4DE" />
      <rect x="57" y="82" width="6" height="22" fill="#E8E4DE" />
      {/* Jacket lapels */}
      <path d="M50 72 L54 90 L44 90 Z" fill="#7A6348" />
      <path d="M70 72 L66 90 L76 90 Z" fill="#7A6348" />
      {/* Tie */}
      <path d="M58 78 L60 74 L62 78 L60 106 Z" fill="#8B2E2E" />
      <path d="M58.5 78 L60 75 L61.5 78" fill="#A33A3A" />
      {/* Elbow patches */}
      <ellipse cx="36" cy="92" rx="5" ry="8" fill="#6B5B3A" />
      <ellipse cx="84" cy="92" rx="5" ry="8" fill="#6B5B3A" />
      {/* Buttons */}
      <circle cx="56" cy="96" r="1.2" fill="#6B5B3A" />
      <circle cx="56" cy="102" r="1.2" fill="#6B5B3A" />

      {/* Arms */}
      <rect x="22" y="74" width="14" height="8" rx="4" fill="#8B7355" />
      <rect x="84" y="74" width="14" height="8" rx="4" fill="#8B7355" />
      {/* Hands */}
      <circle cx="20" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="98" cy="78" r="5" fill="#F0D0B0" />

      {/* Pointer/pen in left hand */}
      <g transform="translate(14, 46)">
        <rect x="0" y="0" width="2.5" height="36" rx="1" fill="#2D3142" />
        <circle cx="1.25" cy="0" r="2" fill="#C94040" />
      </g>

      {/* Econ textbook/chart in right hand */}
      <g transform="translate(90, 54)">
        <rect x="0" y="0" width="20" height="28" rx="2" fill="#2E5470" />
        <rect x="2" y="2" width="16" height="24" rx="1" fill="#3D6B8E" />
        {/* Supply/demand chart */}
        <line x1="5" y1="20" x2="5" y2="6" stroke="white" strokeWidth="0.8" />
        <line x1="5" y1="20" x2="17" y2="20" stroke="white" strokeWidth="0.8" />
        {/* Supply line */}
        <line x1="6" y1="18" x2="16" y2="8" stroke="#4CAF50" strokeWidth="1.2" />
        {/* Demand line */}
        <line x1="6" y1="8" x2="16" y2="18" stroke="#E8564D" strokeWidth="1.2" />
        {/* Intersection dot */}
        <circle cx="11" cy="13" r="1.5" fill="#D4A23A" />
      </g>

      {/* Pants */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#3D3D3D" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#3D3D3D" />

      {/* Shoes */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="#3D2517" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="#3D2517" />
    </svg>
  );
}

function MomAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - messy bun */}
      <circle cx="60" cy="22" r="11" fill="#6B3A2A" />
      {/* Messy bun wisps */}
      <ellipse cx="54" cy="18" rx="4" ry="3" fill="#6B3A2A" />
      <ellipse cx="66" cy="19" rx="3" ry="4" fill="#6B3A2A" />
      <ellipse cx="60" cy="14" rx="5" ry="3" fill="#6B3A2A" />
      {/* Hair base */}
      <path d="M38 48 C38 28, 82 28, 82 48" fill="#6B3A2A" />
      <ellipse cx="60" cy="35" rx="23" ry="14" fill="#6B3A2A" />
      {/* Hair sides - loose strands */}
      <path d="M42 40 C36 42, 37 58, 42 56" fill="#6B3A2A" />
      <path d="M78 40 C84 42, 83 58, 78 56" fill="#6B3A2A" />
      {/* Loose wisp on forehead */}
      <path d="M50 34 Q48 38, 46 42" stroke="#6B3A2A" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F5D0A9" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="48" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Warm smile */}
      <path d="M53 56 Q60 62 67 56" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Teeth hint */}
      <path d="M55 57 Q60 60 65 57" fill="white" />
      {/* Cheeks - warm */}
      <circle cx="47" cy="54" r="3.5" fill="#F0B090" opacity="0.6" />
      <circle cx="73" cy="54" r="3.5" fill="#F0B090" opacity="0.6" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F5D0A9" />

      {/* Casual t-shirt */}
      <rect x="38" y="72" width="44" height="34" rx="4" fill="#6B8E9B" />
      {/* T-shirt neckline */}
      <path d="M48 72 Q60 78 72 72" stroke="#5A7D8A" strokeWidth="1.5" fill="none" />
      {/* Slight shirt wrinkle lines */}
      <path d="M50 86 Q52 88, 54 86" stroke="#5A7D8A" strokeWidth="0.8" fill="none" opacity="0.5" />

      {/* Jeans */}
      <rect x="38" y="104" width="44" height="10" rx="2" fill="#4A6A8A" />
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#4A6A8A" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#4A6A8A" />
      {/* Jean seam */}
      <line x1="50" y1="112" x2="50" y2="128" stroke="#3D5A75" strokeWidth="0.5" />
      <line x1="72" y1="112" x2="72" y2="128" stroke="#3D5A75" strokeWidth="0.5" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#6B8E9B" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#6B8E9B" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#F5D0A9" />
      <circle cx="98" cy="78" r="5" fill="#F5D0A9" />

      {/* Coffee mug in left hand */}
      <g transform="translate(8, 68)">
        <rect x="2" y="4" width="12" height="14" rx="2" fill="white" stroke="#D0D0D0" strokeWidth="1" />
        {/* Mug handle */}
        <path d="M14 7 Q20 7, 20 11 Q20 15, 14 15" stroke="#D0D0D0" strokeWidth="1.5" fill="none" />
        {/* Coffee inside */}
        <rect x="3.5" y="6" width="9" height="10" rx="1" fill="#6B4226" opacity="0.4" />
        {/* Heart on mug */}
        <path d="M6 10 Q6 8, 8 8 Q10 8, 10 10 L8 13 Z" fill="#C94040" opacity="0.6" />
        {/* Steam */}
        <path d="M6 2 Q8 -2, 6 -4" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        <path d="M10 2 Q12 -2, 10 -4" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
      </g>

      {/* Phone in right hand */}
      <g transform="translate(90, 66)">
        <rect x="0" y="0" width="14" height="24" rx="2" fill="#2D3142" />
        <rect x="1.5" y="3" width="11" height="18" rx="1" fill="#6BA3D6" />
        {/* Phone screen content - text lines */}
        <rect x="3" y="6" width="8" height="1.5" rx="0.5" fill="white" opacity="0.6" />
        <rect x="3" y="9" width="6" height="1.5" rx="0.5" fill="white" opacity="0.6" />
        <rect x="3" y="12" width="7" height="1.5" rx="0.5" fill="white" opacity="0.6" />
        <rect x="3" y="15" width="5" height="1.5" rx="0.5" fill="white" opacity="0.6" />
      </g>

      {/* Shoes - sneakers */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="white" stroke="#D0D0D0" strokeWidth="0.8" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="white" stroke="#D0D0D0" strokeWidth="0.8" />
      {/* Sneaker accent */}
      <rect x="40" y="128" width="8" height="2" rx="1" fill="#6B8E9B" />
      <rect x="64" y="128" width="8" height="2" rx="1" fill="#6B8E9B" />
    </svg>
  );
}

function BakeryOwnerAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chef hat (toque) */}
      <ellipse cx="60" cy="36" rx="22" ry="4" fill="#E8E4DE" />
      <rect x="42" y="16" width="36" height="20" rx="4" fill="white" />
      {/* Toque poof */}
      <ellipse cx="50" cy="14" rx="10" ry="8" fill="white" />
      <ellipse cx="70" cy="14" rx="10" ry="8" fill="white" />
      <ellipse cx="60" cy="10" rx="12" ry="9" fill="white" />
      {/* Hat band */}
      <rect x="42" y="32" width="36" height="4" rx="1" fill="#E8E4DE" />

      {/* Hair peeking out */}
      <path d="M40 38 C38 36, 38 44, 42 44" fill="#4A2C17" />
      <path d="M80 38 C82 36, 82 44, 78 44" fill="#4A2C17" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F5D0A9" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#3D3125" />
      <circle cx="67" cy="48" r="2.5" fill="#3D3125" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Happy smile */}
      <path d="M53 56 Q60 63 67 56" stroke="#3D3125" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Teeth hint */}
      <path d="M55 57 Q60 61 65 57" fill="white" />
      {/* Rosy cheeks - emphasized */}
      <circle cx="46" cy="54" r="4" fill="#F0A0A0" opacity="0.6" />
      <circle cx="74" cy="54" r="4" fill="#F0A0A0" opacity="0.6" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F5D0A9" />

      {/* Shirt underneath */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#E8E4DE" />
      {/* Apron */}
      <rect x="42" y="78" width="36" height="38" rx="3" fill="white" stroke="#D0D0D0" strokeWidth="1" />
      {/* Apron neck strap */}
      <line x1="48" y1="72" x2="48" y2="78" stroke="#D0D0D0" strokeWidth="1.5" />
      <line x1="72" y1="72" x2="72" y2="78" stroke="#D0D0D0" strokeWidth="1.5" />
      {/* Apron pocket */}
      <rect x="50" y="96" width="20" height="10" rx="2" fill="white" stroke="#D0D0D0" strokeWidth="0.8" />
      {/* Apron waist tie */}
      <path d="M42 92 L36 96 L34 92" stroke="#D0D0D0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M78 92 L84 96 L86 92" stroke="#D0D0D0" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#E8E4DE" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#E8E4DE" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#F5D0A9" />
      <circle cx="98" cy="78" r="5" fill="#F5D0A9" />

      {/* Rolling pin in left hand */}
      <g transform="translate(6, 62)">
        {/* Pin body */}
        <rect x="4" y="4" width="24" height="6" rx="3" fill="#D4A23A" />
        {/* Pin handles */}
        <rect x="0" y="5" width="6" height="4" rx="2" fill="#8B6914" />
        <rect x="26" y="5" width="6" height="4" rx="2" fill="#8B6914" />
      </g>

      {/* Cupcake in right hand */}
      <g transform="translate(88, 58)">
        {/* Cupcake wrapper */}
        <path d="M2 14 L6 24 L18 24 L22 14 Z" fill="#E8564D" />
        {/* Wrapper lines */}
        <line x1="7" y1="14" x2="8" y2="24" stroke="#C94040" strokeWidth="0.6" />
        <line x1="12" y1="14" x2="12" y2="24" stroke="#C94040" strokeWidth="0.6" />
        <line x1="17" y1="14" x2="16" y2="24" stroke="#C94040" strokeWidth="0.6" />
        {/* Frosting */}
        <ellipse cx="12" cy="12" rx="9" ry="5" fill="#F5A0C0" />
        <ellipse cx="10" cy="9" rx="4" ry="3" fill="#F5B0D0" />
        <ellipse cx="15" cy="10" rx="3" ry="2.5" fill="#F5B0D0" />
        {/* Cherry on top */}
        <circle cx="12" cy="6" r="3" fill="#C94040" />
        <circle cx="11" cy="5" r="1" fill="#E05555" opacity="0.6" />
        {/* Cherry stem */}
        <path d="M12 3 Q14 0, 15 1" stroke="#4A7830" strokeWidth="0.8" fill="none" />
      </g>

      {/* Pants */}
      <rect x="42" y="114" width="16" height="14" rx="2" fill="#2D3142" />
      <rect x="62" y="114" width="16" height="14" rx="2" fill="#2D3142" />

      {/* Shoes */}
      <rect x="40" y="126" width="20" height="6" rx="3" fill="#1A1A2E" />
      <rect x="62" y="126" width="20" height="6" rx="3" fill="#1A1A2E" />
    </svg>
  );
}

function HairStylistAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - stylish with highlight */}
      <path d="M36 48 C36 24, 84 24, 84 48" fill="#1A1A2E" />
      <ellipse cx="60" cy="33" rx="26" ry="15" fill="#1A1A2E" />
      {/* Highlight streak */}
      <path d="M46 26 Q48 34, 44 44" stroke="#9B59B6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M48 25 Q50 33, 46 42" stroke="#8E44AD" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Voluminous hair sides */}
      <path d="M40 38 C32 38, 32 62, 40 60" fill="#1A1A2E" />
      <path d="M80 38 C88 38, 88 62, 80 60" fill="#1A1A2E" />
      {/* Hair flick on right */}
      <path d="M82 50 Q90 46, 88 40" stroke="#1A1A2E" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#D4956E" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D2016" />
      <circle cx="67" cy="48" r="2.5" fill="#2D2016" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Eyelashes hint */}
      <line x1="50" y1="46" x2="49" y2="44.5" stroke="#2D2016" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="56" y1="46" x2="57" y2="44.5" stroke="#2D2016" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="64" y1="46" x2="63" y2="44.5" stroke="#2D2016" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="70" y1="46" x2="71" y2="44.5" stroke="#2D2016" strokeWidth="0.8" strokeLinecap="round" />
      {/* Confident smile */}
      <path d="M53 56 Q60 62 67 56" stroke="#2D2016" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="47" cy="54" r="3" fill="#C08060" opacity="0.5" />
      <circle cx="73" cy="54" r="3" fill="#C08060" opacity="0.5" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#D4956E" />

      {/* Trendy top */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#2D2D2D" />
      {/* V-neckline */}
      <path d="M48 72 Q60 80 72 72" fill="#2D2D2D" stroke="#1A1A1A" strokeWidth="1" />
      {/* Apron over top */}
      <rect x="44" y="80" width="32" height="36" rx="2" fill="#3D3D3D" />
      {/* Apron pocket */}
      <rect x="50" y="98" width="20" height="8" rx="1" fill="#4A4A4A" stroke="#555" strokeWidth="0.5" />
      {/* Scissors in apron pocket */}
      <line x1="58" y1="96" x2="56" y2="100" stroke="#C0C0C0" strokeWidth="1" />
      <line x1="62" y1="96" x2="64" y2="100" stroke="#C0C0C0" strokeWidth="1" />
      {/* Apron strap */}
      <line x1="50" y1="72" x2="50" y2="80" stroke="#4A4A4A" strokeWidth="2" />
      <line x1="70" y1="72" x2="70" y2="80" stroke="#4A4A4A" strokeWidth="2" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#2D2D2D" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#2D2D2D" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#D4956E" />
      <circle cx="98" cy="78" r="5" fill="#D4956E" />

      {/* Scissors in left hand */}
      <g transform="translate(8, 56)">
        {/* Blade 1 */}
        <rect x="8" y="0" width="2" height="18" rx="1" fill="#C0C0C0" transform="rotate(-10 9 9)" />
        {/* Blade 2 */}
        <rect x="12" y="0" width="2" height="18" rx="1" fill="#B0B0B0" transform="rotate(10 13 9)" />
        {/* Pivot */}
        <circle cx="11" cy="12" r="2" fill="#909090" />
        {/* Handles */}
        <ellipse cx="7" cy="20" rx="4" ry="3" stroke="#2D2D2D" strokeWidth="1.5" fill="none" />
        <ellipse cx="16" cy="20" rx="4" ry="3" stroke="#2D2D2D" strokeWidth="1.5" fill="none" />
      </g>

      {/* Hair dryer in right hand */}
      <g transform="translate(90, 56)">
        {/* Dryer body */}
        <ellipse cx="8" cy="10" rx="8" ry="7" fill="#9B59B6" />
        {/* Dryer nozzle */}
        <rect x="14" y="6" width="14" height="8" rx="2" fill="#8E44AD" />
        {/* Dryer handle */}
        <rect x="4" y="16" width="8" height="14" rx="3" fill="#7D3C98" />
        {/* Dryer button */}
        <circle cx="8" cy="8" r="1.5" fill="#C39BD3" />
        {/* Air lines */}
        <line x1="28" y1="8" x2="34" y2="6" stroke="#C39BD3" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
        <line x1="28" y1="10" x2="35" y2="10" stroke="#C39BD3" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
        <line x1="28" y1="12" x2="34" y2="14" stroke="#C39BD3" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
      </g>

      {/* Skinny jeans */}
      <rect x="42" y="114" width="16" height="14" rx="2" fill="#1A1A2E" />
      <rect x="62" y="114" width="16" height="14" rx="2" fill="#1A1A2E" />

      {/* Trendy boots */}
      <rect x="40" y="124" width="20" height="8" rx="3" fill="#2D2D2D" />
      <rect x="62" y="124" width="20" height="8" rx="3" fill="#2D2D2D" />
      {/* Boot heel */}
      <rect x="42" y="130" width="6" height="2" rx="1" fill="#1A1A1A" />
      <rect x="76" y="130" width="6" height="2" rx="1" fill="#1A1A1A" />
    </svg>
  );
}

function F1DriverAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - short */}
      <path d="M40 48 C40 30, 80 30, 80 48" fill="#2A2016" />
      <ellipse cx="60" cy="36" rx="21" ry="12" fill="#2A2016" />
      {/* Hair sides */}
      <path d="M42 42 C39 40, 39 50, 42 49" fill="#2A2016" />
      <path d="M78 42 C81 40, 81 50, 78 49" fill="#2A2016" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D3142" />
      <circle cx="67" cy="48" r="2.5" fill="#2D3142" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Determined expression - slight smile */}
      <path d="M54 56 Q60 60 66 56" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="47" cy="54" r="3" fill="#E0B898" opacity="0.4" />
      <circle cx="73" cy="54" r="3" fill="#E0B898" opacity="0.4" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Racing suit body */}
      <rect x="36" y="72" width="48" height="44" rx="4" fill="#C0281E" />
      {/* Suit collar / high neckline */}
      <rect x="48" y="70" width="24" height="6" rx="2" fill="#D43028" />
      {/* Zipper */}
      <rect x="59" y="74" width="2" height="36" fill="#D0D0D0" />
      <rect x="58.5" y="74" width="3" height="2" rx="1" fill="#A0A0A0" />
      {/* Zipper pull */}
      <rect x="59" y="76" width="2" height="3" rx="0.5" fill="#E0E0E0" />
      {/* Sponsor patches */}
      <rect x="40" y="82" width="14" height="8" rx="1" fill="white" opacity="0.9" />
      <rect x="66" y="82" width="14" height="8" rx="1" fill="white" opacity="0.9" />
      {/* Sponsor text hints */}
      <rect x="42" y="84.5" width="10" height="1.5" rx="0.5" fill="#C0281E" opacity="0.6" />
      <rect x="42" y="87" width="8" height="1.5" rx="0.5" fill="#2D3142" opacity="0.4" />
      <rect x="68" y="84.5" width="10" height="1.5" rx="0.5" fill="#C0281E" opacity="0.6" />
      <rect x="68" y="87" width="8" height="1.5" rx="0.5" fill="#2D3142" opacity="0.4" />
      {/* Chest stripe */}
      <rect x="36" y="96" width="48" height="3" fill="#D4A23A" />
      {/* Team color accents */}
      <rect x="36" y="72" width="4" height="44" rx="2" fill="#1A1A2E" opacity="0.4" />
      <rect x="80" y="72" width="4" height="44" rx="2" fill="#1A1A2E" opacity="0.4" />

      {/* Arms */}
      <rect x="22" y="74" width="14" height="8" rx="4" fill="#C0281E" />
      <rect x="84" y="74" width="14" height="8" rx="4" fill="#C0281E" />
      {/* Arm stripe detail */}
      <rect x="22" y="76" width="14" height="2" fill="#D4A23A" opacity="0.6" />
      <rect x="84" y="76" width="14" height="2" fill="#D4A23A" opacity="0.6" />
      {/* Gloved hands */}
      <circle cx="20" cy="80" r="5" fill="#2D3142" />
      <circle cx="100" cy="80" r="5" fill="#2D3142" />

      {/* Racing helmet in left hand */}
      <g transform="translate(2, 56)">
        {/* Helmet shell */}
        <ellipse cx="16" cy="12" rx="14" ry="12" fill="#C0281E" />
        {/* Helmet visor area */}
        <path d="M6 12 Q8 18, 26 18 Q28 12, 26 8" fill="#2D3142" opacity="0.8" />
        {/* Visor reflection */}
        <path d="M10 12 Q12 16, 22 16" stroke="white" strokeWidth="0.8" fill="none" opacity="0.4" />
        {/* Helmet stripe */}
        <rect x="14" y="0" width="4" height="18" rx="1" fill="#D4A23A" />
        {/* Helmet bottom */}
        <path d="M4 16 Q4 22, 16 24 Q28 22, 28 16" fill="#A02018" />
      </g>

      {/* Racing suit pants */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#C0281E" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#C0281E" />
      {/* Pant stripes */}
      <rect x="40" y="118" width="18" height="2" fill="#D4A23A" opacity="0.5" />
      <rect x="62" y="118" width="18" height="2" fill="#D4A23A" opacity="0.5" />

      {/* Racing boots */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="#1A1A2E" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="#1A1A2E" />
      {/* Boot soles */}
      <rect x="38" y="130" width="22" height="2" rx="1" fill="#0D0D15" />
      <rect x="62" y="130" width="22" height="2" rx="1" fill="#0D0D15" />
    </svg>
  );
}

function ReporterAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair */}
      <path d="M38 46 C38 26, 82 26, 82 46" fill="#2D2016" />
      <ellipse cx="60" cy="34" rx="23" ry="14" fill="#2D2016" />
      {/* Hair sides */}
      <path d="M42 40 C37 42, 38 54, 42 52" fill="#2D2016" />
      <path d="M78 40 C83 42, 82 54, 78 52" fill="#2D2016" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D2016" />
      <circle cx="67" cy="48" r="2.5" fill="#2D2016" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Determined smile */}
      <path d="M54 56 Q60 61 66 56" stroke="#2D2016" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="48" cy="54" r="3" fill="#E0B898" opacity="0.5" />
      <circle cx="72" cy="54" r="3" fill="#E0B898" opacity="0.5" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Press badge lanyard */}
      <line x1="52" y1="68" x2="48" y2="88" stroke="#3A3A3A" strokeWidth="1.2" />
      <line x1="68" y1="68" x2="72" y2="88" stroke="#3A3A3A" strokeWidth="1.2" />
      {/* Badge */}
      <rect x="54" y="88" width="12" height="16" rx="2" fill="white" stroke="#D0D0D0" strokeWidth="1" />
      <rect x="56" y="90" width="8" height="4" rx="1" fill="#4A90D9" />
      <text x="60" y="102" fontSize="4" fontWeight="bold" fill="#333" textAnchor="middle" fontFamily="sans-serif">PRESS</text>

      {/* Collared shirt base */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="white" />
      {/* Collar points */}
      <path d="M50 72 L55 80 L46 78 Z" fill="white" stroke="#D0D0D0" strokeWidth="0.5" />
      <path d="M70 72 L65 80 L74 78 Z" fill="white" stroke="#D0D0D0" strokeWidth="0.5" />
      {/* Button line */}
      <circle cx="60" cy="82" r="1" fill="#D0D0D0" />
      <circle cx="60" cy="88" r="1" fill="#D0D0D0" />

      {/* Press vest over shirt */}
      <rect x="38" y="78" width="18" height="38" rx="2" fill="#5A6B4A" />
      <rect x="64" y="78" width="18" height="38" rx="2" fill="#5A6B4A" />
      {/* Vest pockets */}
      <rect x="40" y="84" width="14" height="10" rx="1" fill="#4D5D3F" stroke="#4D5D3F" strokeWidth="0.5" />
      <rect x="66" y="84" width="14" height="10" rx="1" fill="#4D5D3F" stroke="#4D5D3F" strokeWidth="0.5" />
      {/* Pocket flaps */}
      <rect x="40" y="84" width="14" height="3" rx="1" fill="#526843" />
      <rect x="66" y="84" width="14" height="3" rx="1" fill="#526843" />
      {/* Pen in pocket */}
      <rect x="72" y="82" width="1.5" height="8" rx="0.5" fill="#2D3142" />
      <circle cx="72.75" cy="82" r="1" fill="#C94040" />

      {/* Arms */}
      <rect x="26" y="74" width="14" height="8" rx="4" fill="white" />
      <rect x="80" y="74" width="14" height="8" rx="4" fill="white" />
      {/* Hands */}
      <circle cx="24" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="96" cy="78" r="5" fill="#F0D0B0" />

      {/* Microphone in right hand */}
      <g transform="translate(90, 48)">
        <rect x="2" y="0" width="6" height="20" rx="1" fill="#3A3A3A" />
        <ellipse cx="5" cy="-2" rx="5" ry="6" fill="#555" />
        {/* Mic grille lines */}
        <line x1="2" y1="-4" x2="8" y2="-4" stroke="#777" strokeWidth="0.5" />
        <line x1="1.5" y1="-2" x2="8.5" y2="-2" stroke="#777" strokeWidth="0.5" />
        <line x1="1.5" y1="0" x2="8.5" y2="0" stroke="#777" strokeWidth="0.5" />
        <line x1="2" y1="2" x2="8" y2="2" stroke="#777" strokeWidth="0.5" />
        {/* Mic top shine */}
        <ellipse cx="4" cy="-3" rx="1.5" ry="2" fill="white" opacity="0.15" />
      </g>

      {/* Notepad in left hand */}
      <g transform="translate(6, 60)">
        <rect x="2" y="0" width="18" height="24" rx="2" fill="#F5F0D0" />
        <rect x="2" y="0" width="18" height="4" rx="2" fill="#E8564D" />
        {/* Lines on notepad */}
        <line x1="5" y1="8" x2="17" y2="8" stroke="#C0B890" strokeWidth="0.8" />
        <line x1="5" y1="11" x2="17" y2="11" stroke="#C0B890" strokeWidth="0.8" />
        <line x1="5" y1="14" x2="17" y2="14" stroke="#C0B890" strokeWidth="0.8" />
        <line x1="5" y1="17" x2="14" y2="17" stroke="#C0B890" strokeWidth="0.8" />
        {/* Pencil */}
        <rect x="18" y="-4" width="2" height="18" rx="0.5" fill="#E8C84B" transform="rotate(8 18 -4)" />
        <polygon points="18,-4 20,-4 19,-7" fill="#F5D0A9" transform="rotate(8 18 -4)" />
      </g>

      {/* Pants */}
      <rect x="42" y="112" width="16" height="16" rx="2" fill="#2D3142" />
      <rect x="62" y="112" width="16" height="16" rx="2" fill="#2D3142" />

      {/* Shoes */}
      <rect x="40" y="126" width="20" height="6" rx="3" fill="#1A1410" />
      <rect x="62" y="126" width="20" height="6" rx="3" fill="#1A1410" />
    </svg>
  );
}

function VCAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - neat, side-parted */}
      <path d="M38 46 C38 26, 82 26, 82 46" fill="#3A2A1A" />
      <ellipse cx="60" cy="34" rx="23" ry="14" fill="#3A2A1A" />
      <path d="M40 38 C38 32, 44 26, 60 27 C76 28, 82 34, 80 40" fill="#3A2A1A" />
      {/* Hair sides */}
      <path d="M42 40 C38 40, 38 50, 42 50" fill="#3A2A1A" />
      <path d="M78 40 C82 40, 82 50, 78 50" fill="#3A2A1A" />
      {/* Hair part */}
      <path d="M50 27 Q55 25, 65 28" stroke="#4A3A2A" strokeWidth="1" fill="none" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes */}
      <ellipse cx="53" cy="48" rx="2.5" ry="2" fill="#2D3142" />
      <ellipse cx="67" cy="48" rx="2.5" ry="2" fill="#2D3142" />
      {/* Eye shine */}
      <circle cx="54" cy="47.5" r="0.8" fill="white" />
      <circle cx="68" cy="47.5" r="0.8" fill="white" />
      {/* Eyebrows - confident */}
      <line x1="49" y1="43.5" x2="56" y2="44.5" stroke="#3A2A1A" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="64" y1="44.5" x2="71" y2="43.5" stroke="#3A2A1A" strokeWidth="1.2" strokeLinecap="round" />
      {/* Confident smirk - slightly asymmetric */}
      <path d="M54 56 Q60 60 67 54.5" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="48" cy="54" r="3" fill="#E0B898" opacity="0.4" />
      <circle cx="72" cy="54" r="3" fill="#E0B898" opacity="0.4" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Button-down shirt */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#7BA3C9" />
      {/* Collar */}
      <path d="M50 72 L55 80 L46 78 Z" fill="#7BA3C9" stroke="#6B93B9" strokeWidth="0.5" />
      <path d="M70 72 L65 80 L74 78 Z" fill="#7BA3C9" stroke="#6B93B9" strokeWidth="0.5" />
      {/* Button placket */}
      <rect x="58" y="76" width="4" height="30" fill="#6B93B9" opacity="0.4" />
      <circle cx="60" cy="80" r="1" fill="#5A83A9" />
      <circle cx="60" cy="86" r="1" fill="#5A83A9" />
      <circle cx="60" cy="92" r="1" fill="#5A83A9" />

      {/* Patagonia-style vest */}
      <rect x="38" y="78" width="18" height="38" rx="2" fill="#2D3142" />
      <rect x="64" y="78" width="18" height="38" rx="2" fill="#2D3142" />
      {/* Vest quilted texture */}
      <line x1="38" y1="86" x2="56" y2="86" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="38" y1="92" x2="56" y2="92" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="38" y1="98" x2="56" y2="98" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="38" y1="104" x2="56" y2="104" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="64" y1="86" x2="82" y2="86" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="64" y1="92" x2="82" y2="92" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="64" y1="98" x2="82" y2="98" stroke="#3D4152" strokeWidth="0.5" />
      <line x1="64" y1="104" x2="82" y2="104" stroke="#3D4152" strokeWidth="0.5" />
      {/* Vest zipper */}
      <rect x="56" y="78" width="2" height="38" fill="#4D5162" />
      <rect x="62" y="78" width="2" height="38" fill="#4D5162" />
      {/* Vest chest pocket with logo patch */}
      <rect x="66" y="82" width="12" height="8" rx="1" fill="#252836" />
      <path d="M69 84 L72 87 L75 84" stroke="#FF6B35" strokeWidth="1" fill="none" />

      {/* Arms */}
      <rect x="26" y="74" width="14" height="8" rx="4" fill="#7BA3C9" />
      <rect x="80" y="74" width="14" height="8" rx="4" fill="#7BA3C9" />
      {/* Hands */}
      <circle cx="24" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="96" cy="78" r="5" fill="#F0D0B0" />

      {/* Phone with chart in right hand */}
      <g transform="translate(88, 56)">
        <rect x="0" y="0" width="14" height="24" rx="2" fill="#1A1A2E" />
        <rect x="1.5" y="2" width="11" height="18" rx="1" fill="#1E3A5F" />
        {/* Chart on phone */}
        <polyline points="3,16 5,14 7,15 9,10 11,6" stroke="#4CAF50" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <polygon points="3,16 5,14 7,15 9,10 11,6 11,18 3,18" fill="#4CAF50" opacity="0.2" />
        {/* Dollar sign */}
        <text x="7" y="8" fontSize="4" fill="#4CAF50" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">$</text>
      </g>

      {/* Coffee in left hand */}
      <g transform="translate(8, 66)">
        <rect x="2" y="4" width="12" height="16" rx="2" fill="white" stroke="#D0D0D0" strokeWidth="1" />
        <path d="M14 8 Q19 8, 19 12 Q19 16, 14 16" stroke="#D0D0D0" strokeWidth="1" fill="none" />
        {/* Coffee lid */}
        <rect x="1" y="2" width="14" height="3" rx="1" fill="#6B4226" />
        {/* Steam */}
        <path d="M6 0 Q8 -4, 6 -7" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        <path d="M10 0 Q12 -3, 10 -6" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        {/* Sleeve */}
        <rect x="3" y="8" width="10" height="6" rx="1" fill="#D4956E" opacity="0.6" />
      </g>

      {/* Chinos */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#8B7D6B" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#8B7D6B" />

      {/* Allbirds-style shoes */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="#5A5A5A" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="#5A5A5A" />
    </svg>
  );
}

function PainterAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Beret */}
      <ellipse cx="60" cy="32" rx="24" ry="8" fill="#2D3142" />
      <path d="M36 32 C36 18, 84 18, 84 32" fill="#3D4152" />
      <circle cx="60" cy="20" r="3" fill="#3D4152" />

      {/* Hair - flowing, artistic */}
      <path d="M40 44 C36 36, 38 30, 42 32" fill="#8B4513" />
      <path d="M80 44 C84 36, 82 30, 78 32" fill="#8B4513" />
      {/* Hair sides flowing down */}
      <path d="M42 38 C34 40, 32 60, 38 62" fill="#8B4513" />
      <path d="M78 38 C86 40, 88 60, 82 62" fill="#8B4513" />
      {/* Hair bangs peeking under beret */}
      <path d="M42 34 C46 38, 50 36, 54 38 C58 36, 62 38, 66 36 C70 38, 74 36, 78 34" fill="#8B4513" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F5D0A9" />
      {/* Eyes - dreamy/artistic */}
      <circle cx="53" cy="48" r="2.5" fill="#3D6B4A" />
      <circle cx="67" cy="48" r="2.5" fill="#3D6B4A" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Warm creative smile */}
      <path d="M54 56 Q60 62 66 56" stroke="#5A3A20" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks - rosy */}
      <circle cx="48" cy="55" r="3.5" fill="#E8A090" opacity="0.5" />
      <circle cx="72" cy="55" r="3.5" fill="#E8A090" opacity="0.5" />
      {/* Paint smudge on cheek */}
      <circle cx="74" cy="52" r="1.5" fill="#4A90D9" opacity="0.5" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F5D0A9" />

      {/* Smock/apron body */}
      <rect x="36" y="72" width="48" height="44" rx="4" fill="#D4C4A0" />
      {/* Smock collar/neckline */}
      <path d="M46 72 Q60 80, 74 72" fill="#C4B490" />
      {/* Paint stains on smock */}
      <circle cx="48" cy="86" r="3" fill="#E8564D" opacity="0.6" />
      <circle cx="70" cy="92" r="2.5" fill="#4A90D9" opacity="0.5" />
      <circle cx="52" cy="98" r="2" fill="#E8C84B" opacity="0.6" />
      <circle cx="74" cy="82" r="1.5" fill="#4CAF50" opacity="0.5" />
      <circle cx="44" cy="104" r="2" fill="#8E6BA8" opacity="0.5" />
      {/* Apron pocket */}
      <rect x="50" y="96" width="20" height="14" rx="2" fill="#C4B490" stroke="#B4A480" strokeWidth="0.8" />
      {/* Brushes sticking out of pocket */}
      <rect x="54" y="90" width="2" height="10" rx="0.5" fill="#8B6914" />
      <rect x="62" y="88" width="2" height="12" rx="0.5" fill="#8B6914" />
      <circle cx="55" cy="90" r="1.5" fill="#E8564D" />
      <circle cx="63" cy="88" r="1.5" fill="#4A90D9" />

      {/* Arms */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#D4C4A0" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#D4C4A0" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#F5D0A9" />
      <circle cx="98" cy="78" r="5" fill="#F5D0A9" />

      {/* Paintbrush in right hand */}
      <g transform="translate(92, 40)">
        <rect x="2" y="0" width="3" height="30" rx="1" fill="#8B6914" />
        {/* Ferrule (metal part) */}
        <rect x="1.5" y="-2" width="4" height="4" rx="0.5" fill="#C0C0C0" />
        {/* Brush bristles */}
        <path d="M1 -6 Q3.5 -10, 6 -6 L5.5 -2 L1.5 -2 Z" fill="#E8564D" />
        {/* Paint drip */}
        <circle cx="3.5" cy="-8" r="1" fill="#E8564D" opacity="0.7" />
      </g>

      {/* Palette in left hand */}
      <g transform="translate(2, 62)">
        <ellipse cx="16" cy="14" rx="16" ry="10" fill="#8B6914" />
        {/* Thumb hole */}
        <ellipse cx="14" cy="18" rx="3" ry="2.5" fill="#F5D0A9" />
        {/* Paint dots on palette */}
        <circle cx="8" cy="10" r="2.5" fill="#E8564D" />
        <circle cx="14" cy="7" r="2.5" fill="#E8C84B" />
        <circle cx="21" cy="8" r="2.5" fill="#4A90D9" />
        <circle cx="26" cy="12" r="2.5" fill="#4CAF50" />
        <circle cx="22" cy="16" r="2" fill="#8E6BA8" />
        <circle cx="10" cy="15" r="2" fill="#FF8C00" />
        {/* Mixed paint smear */}
        <ellipse cx="16" cy="12" rx="3" ry="1.5" fill="#C08060" opacity="0.6" />
      </g>

      {/* Pants - paint-stained jeans */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#5A7B9A" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#5A7B9A" />
      {/* Paint stains on pants */}
      <circle cx="46" cy="118" r="1.5" fill="#E8C84B" opacity="0.4" />
      <circle cx="72" cy="122" r="1.5" fill="#4A90D9" opacity="0.4" />

      {/* Canvas shoes */}
      <rect x="38" y="126" width="22" height="6" rx="3" fill="#D4C4A0" />
      <rect x="62" y="126" width="22" height="6" rx="3" fill="#D4C4A0" />
      <rect x="38" y="126" width="22" height="2" rx="1" fill="#C4B490" />
      <rect x="62" y="126" width="22" height="2" rx="1" fill="#C4B490" />
    </svg>
  );
}

function InfluencerAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - stylish, voluminous */}
      <ellipse cx="60" cy="34" rx="26" ry="16" fill="#1A1A2E" />
      <path d="M34 42 C34 22, 86 22, 86 42" fill="#1A1A2E" />
      {/* Hair sides - flowing */}
      <path d="M38 38 C32 40, 30 62, 36 66" fill="#1A1A2E" />
      <path d="M82 38 C88 40, 90 62, 84 66" fill="#1A1A2E" />
      {/* Pink highlights */}
      <path d="M36 44 C32 48, 32 58, 36 62" fill="#D4609A" opacity="0.6" />
      <path d="M84 44 C88 48, 88 58, 84 62" fill="#D4609A" opacity="0.6" />
      <path d="M46 26 C50 22, 56 22, 60 24" fill="#D4609A" opacity="0.4" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#E8C4A0" />
      {/* Eyes - expressive with lashes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D3142" />
      <circle cx="67" cy="48" r="2.5" fill="#2D3142" />
      {/* Eye shine - bigger for sparkle */}
      <circle cx="54" cy="47" r="1" fill="white" />
      <circle cx="68" cy="47" r="1" fill="white" />
      {/* Eyelashes */}
      <path d="M49 46 L50 44.5" stroke="#1A1A2E" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M51 45.5 L51.5 44" stroke="#1A1A2E" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M63 45.5 L63.5 44" stroke="#1A1A2E" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M65 44.5 L66 46" stroke="#1A1A2E" strokeWidth="0.8" strokeLinecap="round" />
      {/* Eyebrows - styled */}
      <path d="M49 43 Q52.5 41.5, 56 43" stroke="#1A1A2E" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M64 43 Q67.5 41.5, 71 43" stroke="#1A1A2E" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* Big smile */}
      <path d="M53 56 Q60 63 67 56" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M55 57 Q60 61 65 57" fill="white" />
      {/* Cheeks - rosy */}
      <circle cx="47" cy="54" r="3.5" fill="#E8A0A0" opacity="0.5" />
      <circle cx="73" cy="54" r="3.5" fill="#E8A0A0" opacity="0.5" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#E8C4A0" />

      {/* Fashionable crop top */}
      <rect x="38" y="72" width="44" height="36" rx="4" fill="#D4609A" />
      {/* Trendy neckline */}
      <path d="M46 72 Q60 78, 74 72" fill="#C04888" />
      {/* Logo/graphic on shirt */}
      <text x="60" y="92" fontSize="6" fill="white" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" opacity="0.8">VIBES</text>

      {/* High-waisted pants */}
      <rect x="38" y="106" width="44" height="6" rx="2" fill="#1A1A2E" />

      {/* Arms */}
      <rect x="26" y="74" width="14" height="8" rx="4" fill="#E8C4A0" />
      <rect x="80" y="74" width="14" height="8" rx="4" fill="#E8C4A0" />
      {/* Hands */}
      <circle cx="24" cy="78" r="5" fill="#E8C4A0" />
      <circle cx="96" cy="78" r="5" fill="#E8C4A0" />

      {/* Phone with selfie cam in right hand */}
      <g transform="translate(88, 52)">
        <rect x="0" y="0" width="14" height="26" rx="2.5" fill="#2D3142" />
        <rect x="1.5" y="2" width="11" height="20" rx="1" fill="#6BA3D6" />
        {/* Camera lens on screen */}
        <circle cx="7" cy="8" r="3" fill="#1A1A2E" />
        <circle cx="7" cy="8" r="2" fill="#2D4060" />
        <circle cx="7" cy="8" r="1" fill="#6BA3D6" />
        {/* Shutter button */}
        <circle cx="7" cy="16" r="2.5" stroke="white" strokeWidth="1" fill="none" />
        <circle cx="7" cy="16" r="1.5" fill="white" opacity="0.5" />
        {/* Notification badges */}
        <circle cx="12" cy="3" r="2" fill="#E8564D" />
        <text x="12" y="4.5" fontSize="2.5" fill="white" textAnchor="middle" fontFamily="sans-serif">9</text>
      </g>

      {/* Ring light in left hand */}
      <g transform="translate(2, 46)">
        {/* Ring light circle */}
        <circle cx="18" cy="16" r="14" stroke="#F5F0D0" strokeWidth="3" fill="none" />
        <circle cx="18" cy="16" r="14" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6" />
        {/* Glow effect */}
        <circle cx="18" cy="16" r="16" stroke="#F5F0D0" strokeWidth="0.5" fill="none" opacity="0.3" />
        {/* Tripod stick */}
        <rect x="16.5" y="30" width="3" height="20" rx="1" fill="#555" />
        {/* Phone mount in center */}
        <rect x="14" y="12" width="8" height="8" rx="1" fill="#333" />
        <rect x="15" y="13" width="6" height="6" rx="0.5" fill="#4A6080" />
      </g>

      {/* Pants legs */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#1A1A2E" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#1A1A2E" />

      {/* Trendy platform sneakers */}
      <rect x="38" y="124" width="22" height="8" rx="4" fill="white" />
      <rect x="62" y="124" width="22" height="8" rx="4" fill="white" />
      {/* Platform sole */}
      <rect x="38" y="128" width="22" height="4" rx="2" fill="#D4609A" />
      <rect x="62" y="128" width="22" height="4" rx="2" fill="#D4609A" />
    </svg>
  );
}

function BigTechAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - clean, short */}
      <path d="M38 48 C38 28, 82 28, 82 48" fill="#2A2016" />
      <ellipse cx="60" cy="35" rx="22" ry="13" fill="#2A2016" />
      {/* Hair sides */}
      <path d="M42 42 C38 40, 38 50, 42 50" fill="#2A2016" />
      <path d="M78 42 C82 40, 82 50, 78 50" fill="#2A2016" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes */}
      <circle cx="53" cy="48" r="2.5" fill="#2D3142" />
      <circle cx="67" cy="48" r="2.5" fill="#2D3142" />
      {/* Eye shine */}
      <circle cx="54" cy="47" r="0.8" fill="white" />
      <circle cx="68" cy="47" r="0.8" fill="white" />
      {/* Relaxed smile */}
      <path d="M55 56 Q60 60 65 56" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="48" cy="54" r="3" fill="#E0B898" opacity="0.4" />
      <circle cx="72" cy="54" r="3" fill="#E0B898" opacity="0.4" />

      {/* AirPods */}
      <ellipse cx="40" cy="52" rx="2.5" ry="3.5" fill="white" />
      <rect x="39" y="54" width="2" height="6" rx="1" fill="white" />
      <ellipse cx="80" cy="52" rx="2.5" ry="3.5" fill="white" />
      <rect x="79" y="54" width="2" height="6" rx="1" fill="white" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Hoodie */}
      <rect x="36" y="72" width="48" height="44" rx="4" fill="#3D6B8E" />
      {/* Hood behind head */}
      <path d="M36 74 C36 68, 42 64, 48 66" fill="#3D6B8E" />
      <path d="M84 74 C84 68, 78 64, 72 66" fill="#3D6B8E" />
      {/* Hoodie neckline/collar */}
      <path d="M46 72 Q60 82, 74 72" fill="#2E5470" />
      {/* Hoodie strings */}
      <line x1="52" y1="76" x2="50" y2="90" stroke="white" strokeWidth="1" strokeLinecap="round" />
      <line x1="68" y1="76" x2="70" y2="90" stroke="white" strokeWidth="1" strokeLinecap="round" />
      <circle cx="50" cy="91" r="1.2" fill="white" />
      <circle cx="70" cy="91" r="1.2" fill="white" />
      {/* Kangaroo pocket */}
      <rect x="44" y="98" width="32" height="14" rx="3" fill="#2E5470" />
      {/* Company logo */}
      <rect x="52" y="82" width="16" height="10" rx="2" fill="#4D8BB0" opacity="0.5" />
      <text x="60" y="90" fontSize="5" fill="white" textAnchor="middle" fontFamily="sans-serif" opacity="0.8">TECH</text>

      {/* Arms - hoodie sleeves */}
      <rect x="24" y="74" width="14" height="8" rx="4" fill="#3D6B8E" />
      <rect x="82" y="74" width="14" height="8" rx="4" fill="#3D6B8E" />
      {/* Hands */}
      <circle cx="22" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="98" cy="78" r="5" fill="#F0D0B0" />

      {/* Open laptop in right hand */}
      <g transform="translate(86, 52)">
        {/* Laptop screen */}
        <rect x="-2" y="-4" width="22" height="16" rx="1.5" fill="#2D3142" />
        <rect x="0" y="-2" width="18" height="12" rx="1" fill="#1E3A5F" />
        {/* Code on screen */}
        <rect x="2" y="0" width="8" height="1.5" rx="0.5" fill="#4CAF50" opacity="0.7" />
        <rect x="2" y="3" width="12" height="1.5" rx="0.5" fill="#6BA3D6" opacity="0.7" />
        <rect x="4" y="6" width="10" height="1.5" rx="0.5" fill="#E8C84B" opacity="0.7" />
        <rect x="4" y="9" width="6" height="1.5" rx="0.5" fill="#6BA3D6" opacity="0.7" />
        {/* Laptop base */}
        <rect x="-4" y="12" width="26" height="3" rx="1" fill="#555" />
        <rect x="-2" y="12" width="22" height="1.5" rx="0.5" fill="#666" />
      </g>

      {/* Jogger pants */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#2D3142" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#2D3142" />
      {/* Jogger cuffs */}
      <rect x="42" y="124" width="14" height="3" rx="1.5" fill="#252836" />
      <rect x="64" y="124" width="14" height="3" rx="1.5" fill="#252836" />

      {/* Sneakers */}
      <rect x="38" y="126" width="22" height="7" rx="3.5" fill="white" />
      <rect x="62" y="126" width="22" height="7" rx="3.5" fill="white" />
      {/* Sole accent */}
      <rect x="38" y="130" width="22" height="3" rx="1.5" fill="#E0E0E0" />
      <rect x="62" y="130" width="22" height="3" rx="1.5" fill="#E0E0E0" />
    </svg>
  );
}

function StartupAvatar({ size = 120 }) {
  return (
    <svg viewBox="0 0 120 160" width={size} height={size * (160 / 120)} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair - slightly messy/tousled */}
      <path d="M38 46 C38 26, 82 26, 82 46" fill="#4A2C17" />
      <ellipse cx="60" cy="34" rx="24" ry="14" fill="#4A2C17" />
      {/* Messy tufts sticking up */}
      <path d="M48 24 C46 18, 50 16, 52 22" fill="#4A2C17" />
      <path d="M58 22 C56 14, 62 14, 62 20" fill="#4A2C17" />
      <path d="M68 24 C70 17, 74 18, 72 24" fill="#4A2C17" />
      {/* Hair sides - a bit unruly */}
      <path d="M40 38 C34 40, 34 56, 40 54" fill="#4A2C17" />
      <path d="M80 38 C86 40, 86 56, 80 54" fill="#4A2C17" />

      {/* Head */}
      <circle cx="60" cy="50" r="18" fill="#F0D0B0" />
      {/* Eyes - wide, excited */}
      <circle cx="53" cy="47" r="3" fill="#2D3142" />
      <circle cx="67" cy="47" r="3" fill="#2D3142" />
      {/* Bigger eye shines for excitement */}
      <circle cx="54.5" cy="46" r="1.2" fill="white" />
      <circle cx="68.5" cy="46" r="1.2" fill="white" />
      <circle cx="52" cy="48" r="0.5" fill="white" />
      <circle cx="66" cy="48" r="0.5" fill="white" />
      {/* Eyebrows - raised, excited */}
      <path d="M49 41 Q52.5 39, 56 41" stroke="#4A2C17" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M64 41 Q67.5 39, 71 41" stroke="#4A2C17" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Big excited grin */}
      <path d="M52 56 Q60 65 68 56" stroke="#2D3142" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M54 57 Q60 63 66 57" fill="white" />
      {/* Cheeks - flushed from excitement/caffeine */}
      <circle cx="47" cy="54" r="3.5" fill="#E8A090" opacity="0.6" />
      <circle cx="73" cy="54" r="3.5" fill="#E8A090" opacity="0.6" />

      {/* Neck */}
      <rect x="55" y="66" width="10" height="6" fill="#F0D0B0" />

      {/* Startup t-shirt */}
      <rect x="38" y="72" width="44" height="44" rx="4" fill="#2D2D2D" />
      {/* T-shirt neckline */}
      <path d="M48 72 Q60 78, 72 72" fill="#222" />
      {/* Startup logo on shirt */}
      <rect x="46" y="82" width="28" height="16" rx="2" fill="#4CAF50" opacity="0.8" />
      <text x="60" y="90" fontSize="5" fill="white" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">LAUNCH</text>
      <text x="60" y="95" fontSize="3.5" fill="white" textAnchor="middle" fontFamily="sans-serif" opacity="0.7">labs.io</text>
      {/* Lanyard from hackathon */}
      <line x1="52" y1="68" x2="50" y2="102" stroke="#E8564D" strokeWidth="1.5" />
      <rect x="46" y="102" width="10" height="12" rx="1.5" fill="white" stroke="#E8564D" strokeWidth="0.8" />
      <rect x="48" y="104" width="6" height="4" rx="1" fill="#4A90D9" opacity="0.5" />
      <text x="51" y="112" fontSize="2.5" fill="#333" textAnchor="middle" fontFamily="sans-serif">HACK</text>

      {/* Arms */}
      <rect x="26" y="74" width="14" height="8" rx="4" fill="#2D2D2D" />
      <rect x="80" y="74" width="14" height="8" rx="4" fill="#2D2D2D" />
      {/* Hands */}
      <circle cx="24" cy="78" r="5" fill="#F0D0B0" />
      <circle cx="96" cy="78" r="5" fill="#F0D0B0" />

      {/* Coffee cup in left hand */}
      <g transform="translate(6, 64)">
        <rect x="2" y="4" width="14" height="18" rx="2" fill="white" stroke="#D0D0D0" strokeWidth="1" />
        <path d="M16 8 Q22 8, 22 13 Q22 18, 16 18" stroke="#D0D0D0" strokeWidth="1" fill="none" />
        {/* Coffee lid */}
        <rect x="1" y="2" width="16" height="3" rx="1" fill="#6B4226" />
        {/* Steam - energetic */}
        <path d="M6 0 Q8 -5, 6 -8" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        <path d="M10 -1 Q12 -5, 10 -9" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        <path d="M14 0 Q16 -4, 14 -7" stroke="#D0D0D0" strokeWidth="0.8" fill="none" />
        {/* Coffee sleeve with writing */}
        <rect x="3" y="10" width="12" height="6" rx="1" fill="#D4956E" />
        <text x="9" y="14.5" fontSize="3" fill="#8B5E3C" textAnchor="middle" fontFamily="sans-serif">3rd cup</text>
      </g>

      {/* Laptop in right hand - slightly tilted, chaotic */}
      <g transform="translate(84, 48) rotate(5)">
        {/* Laptop screen */}
        <rect x="-2" y="-4" width="24" height="18" rx="1.5" fill="#333" />
        <rect x="0" y="-2" width="20" height="14" rx="1" fill="#1A2A40" />
        {/* Slack/terminal on screen */}
        <rect x="2" y="0" width="6" height="10" rx="0.5" fill="#4A154B" opacity="0.6" />
        <rect x="9" y="0" width="10" height="1" rx="0.5" fill="#4CAF50" opacity="0.6" />
        <rect x="9" y="2.5" width="8" height="1" rx="0.5" fill="#6BA3D6" opacity="0.6" />
        <rect x="9" y="5" width="10" height="1" rx="0.5" fill="#E8C84B" opacity="0.6" />
        <rect x="9" y="7.5" width="6" height="1" rx="0.5" fill="#6BA3D6" opacity="0.6" />
        <rect x="9" y="10" width="9" height="1" rx="0.5" fill="#E8564D" opacity="0.6" />
        {/* Laptop base */}
        <rect x="-4" y="14" width="28" height="3" rx="1" fill="#555" />
        <rect x="-2" y="14" width="24" height="1.5" rx="0.5" fill="#666" />
      </g>

      {/* Jeans */}
      <rect x="40" y="112" width="18" height="16" rx="2" fill="#4A6A8A" />
      <rect x="62" y="112" width="18" height="16" rx="2" fill="#4A6A8A" />

      {/* Beat-up sneakers */}
      <rect x="38" y="126" width="22" height="7" rx="3.5" fill="#D0D0D0" />
      <rect x="62" y="126" width="22" height="7" rx="3.5" fill="#D0D0D0" />
      <rect x="38" y="130" width="22" height="3" rx="1.5" fill="#B0B0B0" />
      <rect x="62" y="130" width="22" height="3" rx="1.5" fill="#B0B0B0" />
    </svg>
  );
}

const AVATAR_MAP = {
  farmer: FarmerAvatar,
  marketer: MarketerAvatar,
  'real-estate-agent': RealEstateAvatar,
  'public-equities-investor': InvestorAvatar,
  'elementary-school-teacher': ElementaryTeacherAvatar,
  'college-economics-professor': EconProfessorAvatar,
  mom: MomAvatar,
  'bakery-owner': BakeryOwnerAvatar,
  'hair-stylist': HairStylistAvatar,
  'formula-1-driver': F1DriverAvatar,
  reporter: ReporterAvatar,
  'venture-capitalist': VCAvatar,
  painter: PainterAvatar,
  'influencer-creator': InfluencerAvatar,
  'big-tech-employee': BigTechAvatar,
  'series-a-startup-employee': StartupAvatar,
  'construction-manager': ConstructionManagerAvatar,
  architect: ArchitectAvatar,
  'functional-medicine-doctor': FunctionalMedicineAvatar,
  'pilates-studio-owner': PilatesOwnerAvatar,
};

export default function ProfessionAvatar({ professionId, size = 120, avatarSvg }) {
  const AvatarComponent = AVATAR_MAP[professionId];
  if (AvatarComponent) return <AvatarComponent size={size} />;

  if (avatarSvg) {
    return (
      <div
        className="dynamic-avatar"
        style={{ width: size, height: size * (160 / 120) }}
        dangerouslySetInnerHTML={{ __html: avatarSvg }}
      />
    );
  }

  return null;
}
