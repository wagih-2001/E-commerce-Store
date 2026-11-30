type BadgeProps = {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'outline';
  children: React.ReactNode;
  className?: string;
};

const variants = {
  default: 'bg-secondary text-secondary-foreground',
  success: 'bg-success/10 text-success',
  warning: 'bg-yellow-500/10 text-yellow-600',
  danger: 'bg-destructive/10 text-destructive',
  outline: 'border border-border bg-transparent'
};

export function Badge({
  variant = 'default',
  children,
  className = ''
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
