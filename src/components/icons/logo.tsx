import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={cn("h-8 w-auto text-primary", className)}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M50 90C77.6142 90 100 67.6142 100 40C100 25 90 10 75 10"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M50 90C22.3858 90 0 67.6142 0 40C0 25 10 10 25 10"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M20 70C30 80 70 80 80 70"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M30 55C40 65 60 65 70 55"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M50 35.8329C55.3168 31.0666 63.7979 31.0666 69.1147 35.8329C74.4315 40.5992 74.4315 48.4008 69.1147 53.1671L50 70L30.8853 53.1671C25.5685 48.4008 25.5685 40.5992 30.8853 35.8329C36.2021 31.0666 44.6832 31.0666 50 35.8329Z"
      fill="currentColor"
      fillOpacity="0.3"
    />
  </svg>
);
