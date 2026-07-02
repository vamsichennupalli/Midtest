interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
}

export default function StarRating({ rating, reviewCount, size = 'sm' }: StarRatingProps) {
  const starSize = size === 'sm' ? 'text-xs' : 'text-sm';
  return (
    <div className="flex items-center gap-1.5">
      <div className={`flex ${starSize}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}
          >
            ★
          </span>
        ))}
      </div>
      <span className={`font-semibold text-gray-700 ${starSize}`}>{rating.toFixed(1)}</span>
      {reviewCount !== undefined && (
        <span className={`text-gray-400 ${starSize}`}>({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}
