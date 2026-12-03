import { cn } from "@/lib/utils";

type IconProps = { className?: string };

function IconShell({
  className,
  children,
  fill = true,
}: IconProps & { children: React.ReactNode; fill?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? undefined : "currentColor"}
      strokeWidth={fill ? undefined : 1.6}
      aria-hidden
      className={cn("h-4 w-4", className)}
    >
      {children}
    </svg>
  );
}

export function NextJsIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm4.5 14.5h-1.7l-4.2-6.3v6.3H9V7.5h1.8l4 6.1V7.5h1.7v9Z" />
    </IconShell>
  );
}

export function ReactIcon({ className }: IconProps) {
  return (
    <IconShell className={className} fill={false}>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </IconShell>
  );
}

export function TypeScriptIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M2 2h20v20H2V2Zm10.2 9.1H9.1v8.3H7.2v-8.3H4.2V9.5h8V11Zm7.1-.1c.4.2.7.5 1 .9l-1.3 1a2 2 0 0 0-1.7-.9c-.7 0-1.1.3-1.1.7 0 .4.3.6 1.4.9l.7.2c1.8.5 2.7 1.2 2.7 2.7 0 1.7-1.3 2.8-3.5 2.8-1.5 0-2.6-.5-3.4-1.5l1.3-1c.5.7 1.2 1 2.1 1 .8 0 1.3-.3 1.3-.8 0-.4-.3-.7-1.5-1l-.7-.2c-1.7-.5-2.5-1.2-2.5-2.6 0-1.5 1.3-2.6 3.2-2.6 1.3 0 2.3.4 3 .9Z" />
    </IconShell>
  );
}

export function PythonIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M12 2c-3.4 0-3.2 1.5-3.2 1.5v1.6h3.3v.5H6.4S4 5.7 4 10.2s1.9 3.2 1.9 3.2h1.2V11s0-1.9 1.9-1.9h3.4S14.5 9 14.5 7.4V4.1S14.6 2 12 2Zm-1.8 1c.4 0 .8.3.8.8s-.4.8-.8.8-.8-.3-.8-.8.4-.8.8-.8Zm5.5 4.8v1.6s0 1.9-1.9 1.9H10.4S8.4 11.4 8.4 13v3s.1 2 2.7 2c3.4 0 3.2-1.5 3.2-1.5v-1.6h-3.3v-.5h5.7S20 14.3 20 9.8s-1.9-3.2-1.9-3.2h-1.6Zm-1.7 8.1c.4 0 .8.3.8.8s-.4.8-.8.8-.8-.3-.8-.8.4-.8.8-.8Z" />
    </IconShell>
  );
}

export function AwsIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M7.2 15.7c0 .2-.1.3-.3.3H5.7c-.2 0-.3-.1-.4-.2l-1.5-3-.7 1v1.6c0 .2-.1.3-.3.3H1.7c-.2 0-.3-.1-.3-.3V9.4c0-.2.1-.3.3-.3h1c.2 0 .3.1.3.3v3.2l1.6-2.3c.1-.2.2-.2.4-.2h1.1c.1 0 .2.1.2.2 0 0 0 .1-.1.2l-1.8 2.2 2.2 2.8c.1.1.1.2.1.2Zm4 .3c-.8 0-1.3-.2-1.7-.7-.1-.1-.1-.2 0-.3l.6-.6c.1-.1.2-.1.3 0 .3.3.6.5 1 .5.5 0 .8-.2.8-.6 0-.3-.2-.5-.8-.7l-.4-.1c-1-.3-1.5-.8-1.5-1.6 0-1 .8-1.7 1.9-1.7.7 0 1.2.2 1.6.6.1.1.1.2 0 .3l-.6.6c-.1.1-.2.1-.3 0-.2-.2-.5-.3-.8-.3-.4 0-.6.2-.6.5 0 .3.2.4.8.6l.4.1c1.1.3 1.6.8 1.6 1.7 0 1-.8 1.8-2 1.8Zm5.5 0h-1c-.2 0-.3-.1-.3-.3v-3.9l-1.3 3.8c-.1.2-.2.3-.4.3h-.8c-.2 0-.3-.1-.4-.3l-1.3-3.8v3.9c0 .2-.1.3-.3.3h-1c-.2 0-.3-.1-.3-.3V9.4c0-.2.1-.3.3-.3h1.2c.2 0 .3.1.4.3l1.5 4.4 1.5-4.4c.1-.2.2-.3.4-.3h1.1c.2 0 .3.1.3.3v6.3c0 .2-.1.3-.3.3Zm3.6 0c-.8 0-1.3-.2-1.7-.7-.1-.1-.1-.2 0-.3l.6-.6c.1-.1.2-.1.3 0 .3.3.6.5 1 .5.5 0 .8-.2.8-.6 0-.3-.2-.5-.8-.7l-.4-.1c-1-.3-1.5-.8-1.5-1.6 0-1 .8-1.7 1.9-1.7.7 0 1.2.2 1.6.6.1.1.1.2 0 .3l-.6.6c-.1.1-.2.1-.3 0-.2-.2-.5-.3-.8-.3-.4 0-.6.2-.6.5 0 .3.2.4.8.6l.4.1c1.1.3 1.6.8 1.6 1.7 0 1-.8 1.8-2 1.8Z" />
    </IconShell>
  );
}

export function PostgresIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M12.1 2C8.3 2 7 4.7 7 4.7S5 5.4 5 8.4c0 2.4 1.2 3.7 1.2 3.7S5 13.4 5 15.8c0 3.4 2.9 4.2 2.9 4.2s.5 2 4.2 2 4.2-2 4.2-2 2.9-.8 2.9-4.2c0-2.4-1.2-3.7-1.2-3.7S20 10.8 20 8.4c0-3-2-3.7-2-3.7S16 2 12.1 2Zm-.4 2.2c.8 0 1.4.5 1.4 1.1 0 .6-.6 1.1-1.4 1.1-.8 0-1.4-.5-1.4-1.1 0-.6.6-1.1 1.4-1.1Zm3.7 1.5c.6.1 1 .6 1 1.2 0 .6-.5 1-1.1.9-.6-.1-1-.6-1-1.2.1-.6.5-1 1.1-.9ZM9.3 8.4c.7 0 1.3.6 1.3 1.3S10 11 9.3 11s-1.3-.6-1.3-1.3.6-1.3 1.3-1.3Zm5.4 0c.7 0 1.3.6 1.3 1.3S15.4 11 14.7 11s-1.3-.6-1.3-1.3.6-1.3 1.3-1.3ZM12 12.2c1.6 0 2.6.7 2.6 1.7 0 1.5-1.3 2-2.6 2s-2.6-.5-2.6-2c0-1 .9-1.7 2.6-1.7Z" />
    </IconShell>
  );
}

export function VercelIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M12 3 22 21H2L12 3Z" />
    </IconShell>
  );
}

export function GitIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M22.4 10.9 13.1 1.6a2.2 2.2 0 0 0-3.1 0L8.4 3.2l2 2A1.6 1.6 0 0 1 12.5 7.3l1.9 1.9a1.6 1.6 0 1 1-1 1l-1.8-1.8v4.7a1.6 1.6 0 1 1-1.3 0V8.3a1.6 1.6 0 0 1-.9-2.2L7.3 4.1 1.6 9.8a2.2 2.2 0 0 0 0 3.1l7.4 7.4a2.2 2.2 0 0 0 3.1 0l7.2-7.2a2.2 2.2 0 0 0 0-3.1Z" />
    </IconShell>
  );
}

export function TailwindIcon({ className }: IconProps) {
  return (
    <IconShell className={className}>
      <path d="M12 6.5c-2.5 0-4.1 1.2-4.7 3.7.9-1.2 2-1.7 3.3-1.4.7.2 1.2.7 1.8 1.3.9 1 1.7 1.9 3.7 1.9 2.5 0 4.1-1.2 4.7-3.7-.9 1.2-2 1.7-3.3 1.4-.7-.2-1.2-.7-1.8-1.3-.9-1-1.7-1.9-3.7-1.9Zm-4.7 5.6c-2.5 0-4.1 1.2-4.7 3.7.9-1.2 2-1.7 3.3-1.4.7.2 1.2.7 1.8 1.3.9 1 1.7 1.9 3.7 1.9 2.5 0 4.1-1.2 4.7-3.7-.9 1.2-2 1.7-3.3 1.4-.7-.2-1.2-.7-1.8-1.3-.9-1-1.7-1.9-3.7-1.9Z" />
    </IconShell>
  );
}
