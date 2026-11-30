import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Rising sun behind twin sprouting leaves — Brand Mark */
export function KisanLogoIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="48" height="48" rx="14" fill="#047857" />
      <circle cx="24" cy="21" r="9" fill="#FBBF24" />
      <path d="M24 7V10M35 12L33 14M13 12L15 14M38 21H35M13 21H10" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 38V24" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 31C16 31 11 25 11 19C17 19 22 23 24 31Z" fill="#34D399" />
      <path d="M24 29C32 29 37 23 37 17C31 17 26 21 24 29Z" fill="#6EE7B7" />
      <path d="M12 38C16 35.5 32 35.5 36 38" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Friendly village farm home with green field and sun */
export function HomeFarmIcon({ className = 'w-7 h-7', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="36" cy="12" r="5" fill="#F59E0B" />
      <path d="M7 23L24 9L41 23" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 21V37C12 38.7 13.3 40 15 40H33C34.7 40 36 38.7 36 37V21L24 11.5L12 21Z" fill="#ECFDF5" stroke="#047857" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="20" y="27" width="8" height="13" rx="2" fill="#D97706" />
      <circle cx="24" cy="20" r="2.5" fill="#10B981" />
    </svg>
  );
}

/** Golden Microphone with bold sound waves — unmistakable "Speak & Hear" */
export function VoiceSpeakIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true" {...props}>
      {/* Sound wave arcs */}
      <path d="M11 20C8.5 23.5 8.5 29.5 11 33" stroke="currentColor" strokeOpacity="0.7" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M6 16C2.5 21.5 2.5 31.5 6 37" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M45 20C47.5 23.5 47.5 29.5 45 33" stroke="currentColor" strokeOpacity="0.7" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M50 16C53.5 21.5 53.5 31.5 50 37" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.6" strokeLinecap="round" />
      {/* Mic capsule */}
      <rect x="20" y="8" width="16" height="26" rx="8" fill="currentColor" />
      <path d="M24 15H32M24 20H32" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
      {/* Mic stand */}
      <path d="M14.5 27C14.5 34.5 20.5 40.5 28 40.5C35.5 40.5 41.5 34.5 41.5 27" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M28 40.5V48M21 48H35" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

/** Leaf Disease Doctor: Green leaf with brown blight spots + red/white medical doctor cross */
export function LeafDoctorIcon({ className = 'w-12 h-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="64" height="64" rx="18" fill="#ECFDF5" />
      {/* Main green leaf */}
      <path
        d="M14 48C14 28 28 13 49 12C48 33 36 48 16 49L14 48Z"
        fill="#10B981"
        stroke="#047857"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Leaf central vein */}
      <path d="M12 51C21 42 32 30 45 17" stroke="#065F46" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 37L24 27M34 29L39 32" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
      {/* Realistic disease blight spots on leaf */}
      <circle cx="29" cy="24" r="3.4" fill="#FDE047" />
      <circle cx="29" cy="24" r="1.9" fill="#92400E" />
      <circle cx="38" cy="22" r="2.7" fill="#FDE047" />
      <circle cx="38" cy="22" r="1.4" fill="#92400E" />
      {/* Doctor Medical Cross Badge */}
      <circle cx="47" cy="46" r="12" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
      <path d="M47 40V52M41 46H53" stroke="#DC2626" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

/** Soil & Crop Test: Layered red-ochre & dark topsoil mound with vibrant sprout and golden sun */
export function SoilCropIcon({ className = 'w-12 h-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="64" height="64" rx="18" fill="#FEF3C7" />
      {/* Warm Sun */}
      <circle cx="48" cy="16" r="6" fill="#F59E0B" />
      {/* Healthy Twin Crop Sprout */}
      <path d="M32 39V22" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 29C22 29 17 22 17 15C24 15 30 20 32 29Z" fill="#10B981" stroke="#047857" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 26C41 26 46 20 46 14C39 14 34 18 32 26Z" fill="#34D399" stroke="#047857" strokeWidth="2" strokeLinejoin="round" />
      {/* Red/Brown Layered Topsoil Mound */}
      <path d="M10 46C14 37 22 35 32 35C42 35 50 37 54 46Z" fill="#B45309" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 53C10 46 18 44 32 44C46 44 54 46 56 53H8Z" fill="#78350F" />
      {/* Soil texture dots */}
      <circle cx="22" cy="41" r="1.5" fill="#FDE68A" />
      <circle cx="35" cy="40" r="1.6" fill="#FDE68A" />
      <circle cx="43" cy="42" r="1.4" fill="#FDE68A" />
      <circle cx="28" cy="49" r="1.5" fill="#D97706" />
      <circle cx="39" cy="49" r="1.5" fill="#D97706" />
    </svg>
  );
}

/** Crop Profit Ledger: Account book + bold Golden Rupee ₹ coin + upward harvest arrow */
export function ProfitLedgerIcon({ className = 'w-12 h-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="64" height="64" rx="18" fill="#E6F7F1" />
      {/* Ledger Book */}
      <rect x="11" y="13" width="32" height="40" rx="5" fill="#FFFFFF" stroke="#047857" strokeWidth="2.4" />
      <path d="M17 13V53" stroke="#10B981" strokeWidth="2.2" />
      {/* Ledger rows */}
      <path d="M22 22H37M22 29H35M22 36H31" stroke="#6EE7B7" strokeWidth="2.6" strokeLinecap="round" />
      {/* Rising Profit Bars */}
      <rect x="22" y="42" width="4" height="6" rx="1" fill="#10B981" />
      <rect x="28" y="39" width="4" height="9" rx="1" fill="#059669" />
      {/* Bold Golden Rupee Coin */}
      <circle cx="44" cy="41" r="13" fill="#F59E0B" stroke="#B45309" strokeWidth="2.4" />
      <circle cx="44" cy="41" r="9.5" fill="#FBBF24" />
      {/* ₹ Rupee Symbol */}
      <path
        d="M39.5 36.2H48.5M39.5 39.5H48.5M42 36.2C44.8 36.2 46 37.5 46 39.4C46 41.3 44.5 42.6 41.5 42.6H40.5L46.8 47.5"
        stroke="#78350F"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Agri-Reels Feed: Vertical phone video card with bright Play button & leaf sprout */
export function AgriReelsIcon({ className = 'w-12 h-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="64" height="64" rx="18" fill="#ECFCCB" />
      {/* Vertical Phone/Video Frame */}
      <rect x="16" y="9" width="32" height="46" rx="8" fill="#064E3B" stroke="#047857" strokeWidth="2.4" />
      <rect x="20" y="14" width="24" height="34" rx="4" fill="#10B981" />
      {/* Warm Sun horizon inside reel */}
      <circle cx="38" cy="20" r="3.5" fill="#FDE047" />
      {/* Big Golden Play Circle */}
      <circle cx="32" cy="31" r="9.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M29.5 26.8L36.8 31L29.5 35.2V26.8Z" fill="#FFFFFF" />
      {/* Video sound wave bar */}
      <path d="M25 51H39" stroke="#A7F3D0" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** Clear Camera Icon for "Take Photo" */
export function CameraPhotoIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M12 9L14.5 6H21.5L24 9H29C31.2 9 33 10.8 33 13V26C33 28.2 31.2 30 29 30H7C4.8 30 3 28.2 3 26V13C3 10.8 4.8 9 7 9H12Z" fill="#FFFFFF" fillOpacity="0.95" />
      <circle cx="18" cy="19.5" r="6.5" fill="#047857" />
      <circle cx="18" cy="19.5" r="3.5" fill="#FBBF24" />
      <circle cx="27.5" cy="13.5" r="1.7" fill="#D97706" />
    </svg>
  );
}

/** Clear Gallery Photo Picker Icon */
export function GalleryPhotoIcon({ className = 'w-6 h-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="4" y="6" width="28" height="24" rx="5" fill="#ECFDF5" stroke="#047857" strokeWidth="2.2" />
      <circle cx="13" cy="14" r="3" fill="#F59E0B" />
      <path d="M6 26L14 18L20 23L25 18.5L30 26H6Z" fill="#10B981" />
    </svg>
  );
}

/** Loud Speaker with Sound Waves — unmistakable "Listen Aloud" */
export function SpeakerWaveIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M4 11H8.5L15 5.5V22.5L8.5 17H4C3.2 17 2.5 16.3 2.5 15.5V12.5C2.5 11.7 3.2 11 4 11Z" fill="currentColor" />
      <path d="M18.5 10C20.2 11.7 20.2 16.3 18.5 18" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M22 7.2C25 10.6 25 17.4 22 20.8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

/** Organic Neem Leaf & Golden Oil Drop Icon */
export function NeemOrganicIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="12" fill="#ECFDF5" />
      <path d="M10 29C10 17 19 9 30 9C30 21 22 29 10 29Z" fill="#10B981" stroke="#047857" strokeWidth="1.8" />
      <path d="M9 30L25 14" stroke="#065F46" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M29 21C29 21 34 26 34 29.5C34 32.3 31.8 34.5 29 34.5C26.2 34.5 24 32.3 24 29.5C24 26 29 21 29 21Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
    </svg>
  );
}

/** Chemical Spray Bottle Icon */
export function SprayBottleIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="12" fill="#FEF3C7" />
      <path d="M14 10H24L26 14H14V10Z" fill="#047857" />
      <rect x="13" y="15" width="14" height="17" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
      <rect x="16" y="20" width="8" height="7" rx="1.5" fill="#FFFBEB" />
      <path d="M26 12H31M32 10L34 8M32 14L34 16" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Drip Water Droplet + Green Plant */
export function DripWaterIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="12" fill="#E0F2FE" />
      <path d="M20 7C20 7 29 17 29 23.5C29 28.5 25 32.5 20 32.5C15 32.5 11 28.5 11 23.5C11 17 20 7 20 7Z" fill="#0284C7" />
      <path d="M17 24C17 20 20 18 23 18C23 22 20 24 17 24Z" fill="#6EE7B7" />
    </svg>
  );
}

/** Crop Rotation Cycle Icon */
export function RotationCycleIcon({ className = 'w-8 h-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="12" fill="#FEF3C7" />
      <path d="M11 18A9 9 0 0 1 28 14" stroke="#047857" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M25 10L29 14L24 16" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 22A9 9 0 0 1 12 26" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M15 30L11 26L16 24" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="3.5" fill="#10B981" />
    </svg>
  );
}

/** Pictorial Crop & Topic Mini Icons for Instant Visual Recognition */
export function CropPictogram({
  kind,
  className = 'w-6 h-6',
}: {
  kind: 'auto' | 'chilli' | 'tomato' | 'paddy' | 'cotton' | 'groundnut' | 'fertilizer' | 'rain';
  className?: string;
}) {
  switch (kind) {
    case 'chilli':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M17 6C19 5 21 6 22 8" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 8C21 10 21 16 17 20C14 23 10 24 7 23C10 20 12 17 13 13C14 10 15.5 7.5 18 8Z" fill="#DC2626" />
          <path d="M15 11C15.5 14 14 17 11.5 19.5" stroke="#FCA5A5" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="16" r="8.5" fill="#EF4444" />
          <path d="M14 5V9M10 8L14 10L18 8" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11" cy="14" r="1.8" fill="#FCA5A5" />
        </svg>
      );
    case 'paddy':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 24V7" stroke="#A16207" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="10.5" cy="11" rx="2.6" ry="1.6" transform="rotate(-35 10.5 11)" fill="#EAB308" />
          <ellipse cx="17.5" cy="10" rx="2.6" ry="1.6" transform="rotate(35 17.5 10)" fill="#F59E0B" />
          <ellipse cx="10" cy="16" rx="2.6" ry="1.6" transform="rotate(-35 10 16)" fill="#F59E0B" />
          <ellipse cx="18" cy="15" rx="2.6" ry="1.6" transform="rotate(35 18 15)" fill="#EAB308" />
          <ellipse cx="14" cy="6.5" rx="2" ry="2.6" fill="#FACC15" />
        </svg>
      );
    case 'cotton':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="11" r="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="9.5" cy="15" r="4.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="18.5" cy="15" r="4.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M10 20L14 18L18 20L14 24L10 20Z" fill="#047857" />
        </svg>
      );
    case 'groundnut':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M9 11C9 7.8 11.2 6 14 6C16.8 6 19 7.8 19 11C19 12.6 18 13.7 18 15C18 16.3 19.2 17.5 19.2 19.5C19.2 22.3 16.8 24 14 24C11.2 24 8.8 22.3 8.8 19.5C8.8 17.5 10 16.3 10 15C10 13.7 9 12.6 9 11Z" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
          <path d="M12 10H16M11.5 19H16.5" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'fertilizer':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="8" width="16" height="16" rx="4" fill="#10B981" stroke="#047857" strokeWidth="1.8" />
          <path d="M9 8L7 5H21L19 8" fill="#F59E0B" />
          <path d="M14 12V20M11 15C11 13.5 12.5 12.5 14 12.5C15.5 12.5 17 13.5 17 15" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'rain':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M8 17H21C23.2 17 25 15.2 25 13C25 10.9 23.4 9.2 21.3 9C20.6 6.4 18.2 4.5 15.4 4.5C12.2 4.5 9.6 7 9.4 10.1C7.4 10.4 6 12 6 14C6 15.7 7 17 8 17Z" fill="#38BDF8" />
          <path d="M10 20L9 23M15 20L14 23M20 20L19 23" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="9" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" />
          <path d="M10 18C10 12.5 14 9 19 9C19 14.5 15 18 10 18Z" fill="#10B981" />
        </svg>
      );
  }
}
