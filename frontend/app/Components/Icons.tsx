type IconProps = {
  className?: string;
  strokeWidth?: number;
};

export function SearchIcon({ className = "h-5 w-5", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.6 15.6 4.6 4.6" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ className = "h-4 w-4", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6 18 18M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

export function FileIcon({ className = "h-5 w-5", strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path d="M6.5 3.5h7l4 4v13h-11z" strokeLinejoin="round" />
      <path d="M13.5 3.5v4h4" />
      <path d="M9.5 12h5M9.5 15.5h5" strokeLinecap="round" />
    </svg>
  );
}

export function ImageIcon({ className = "h-5 w-5", strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="4.5" width="17" height="15" />
      <circle cx="8.75" cy="9.75" r="1.5" />
      <path d="m4 17 4.8-4.8 3.7 3.7 2.6-2.6L20 17" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatIcon({ className = "h-5 w-5", strokeWidth = 1.4 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path d="M4 5.5h16v11H9.2L4 20.5z" strokeLinejoin="round" />
      <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <path
        d="m5 12.5 4.2 4.2L19 6.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    >
      <rect x="9.2" y="9.2" width="10.6" height="10.6" rx="2.4" />
      <path
        d="M14.8 6.1A2.9 2.9 0 0 0 12 3.6H6.4a2.8 2.8 0 0 0-2.8 2.8v5.6a2.9 2.9 0 0 0 2.5 2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
