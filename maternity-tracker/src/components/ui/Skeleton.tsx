// ═══════════════════════════════════════════════════════
// SKELETON COMPONENT — Loading placeholder
// ═══════════════════════════════════════════════════════

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

export default function Skeleton({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1,
}: SkeletonProps) {
  const baseClasses = 'skeleton rounded animate-shimmer';

  const variantClasses = {
    text: 'h-4 rounded-md',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
    card: 'rounded-2xl h-40',
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`
            ${baseClasses}
            ${variantClasses[variant]}
            ${className}
          `}
          style={{
            width: width || (variant === 'circular' ? '40px' : '100%'),
            height: height || (variant === 'circular' ? '40px' : undefined),
          }}
        />
      ))}
    </>
  );
}
