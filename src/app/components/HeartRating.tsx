import { Heart } from 'lucide-react';

interface HeartRatingProps {
  value: number;
  onChange?: (v: number) => void;
  size?: number;
  readonly?: boolean;
}

export function HeartRating({ value, onChange, size = 24, readonly = false }: HeartRatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <button
          key={i}
          disabled={readonly}
          onClick={() => onChange?.(i)}
          className={`transition-transform duration-150 ${!readonly ? 'active:scale-125 cursor-pointer' : 'cursor-default'}`}
        >
          <Heart
            size={size}
            fill={i <= value ? '#EF4444' : 'none'}
            stroke={i <= value ? '#EF4444' : '#D1D5DB'}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
}
