import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function Github({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.9c0-1.1-.1-1.6-.5-2.1 3.3-.4 6.5-1.6 6.5-7.2 0-1.6-.6-2.9-1.5-3.9.2-.4.6-1.9-.1-3.9 0 0-1.3-.4-4.1 1.5a14.2 14.2 0 0 0-7.6 0C4.9.6 3.6 1 3.6 1c-.7 2-.3 3.5-.1 3.9A5.7 5.7 0 0 0 2 8.8c0 5.6 3.2 6.8 6.5 7.2-.4.5-.5 1.2-.5 2.1V22" />
    </svg>
  );
}

export function Linkedin({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="9" width="4" height="12" /><path d="M15 9a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-4 0v6H9V9h4v2" /><circle cx="5" cy="4" r="2" />
    </svg>
  );
}
