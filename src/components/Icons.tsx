// Iconos SVG en línea (sustituyen react-native-vector-icons)
type P = { size?: number };
const svg = (size: number, d: string) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
export const HomeIcon = ({ size = 28 }: P) => svg(size, 'M3 11 12 3l9 8M5 9.5V21h5v-6h4v6h5V9.5');
export const FlameIcon = ({ size = 28 }: P) => svg(size, 'M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 2-5 5-5 8 0 4 3 7 7 7z');
export const SignOutIcon = ({ size = 28 }: P) => svg(size, 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9');
export const ChevronLeft = ({ size = 32 }: P) => svg(size, 'M15 18l-6-6 6-6');
export const BookIcon = ({ size = 28 }: P) => svg(size, 'M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z');
export const TrophyIcon = ({ size = 28 }: P) => svg(size, 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3');
export const EyeIcon = ({ size = 22 }: P) => svg(size, 'M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z');
export const EyeOffIcon = ({ size = 22 }: P) => svg(size, 'M17.9 17.9A10 10 0 0 1 12 19c-7 0-11-7-11-7a18 18 0 0 1 5-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 7 11 7a18 18 0 0 1-2.2 3.2M1 1l22 22');
export const VolumeIcon = ({ size = 22 }: P) => svg(size, 'M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14');
