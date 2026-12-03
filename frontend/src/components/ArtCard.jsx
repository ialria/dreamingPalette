
function ArtCard({
  image,
  title,
  description = "",
  price = null,
  originalPrice = null,
  isSold = false,
  badge = "",
  className = "",
  variant = "category",
  onAddToCart,
}) {
  if (variant === "painting") {
    const hasDiscount =
      originalPrice !== null &&
      originalPrice > price &&
      price !== null;

    const discountPercent = hasDiscount
      ? Math.round(
          ((originalPrice - price) / originalPrice) * 100
        )
      : 0;

    const formatPrice = (amount) =>
      `Rs. ${amount.toLocaleString("en-PK")}`;

    return (
      <article className="painting-card">
        {/* Painting image */}
        <div className="painting-card-image">
          <img
            src={image}
            alt={title}
            loading="lazy"
          />

          <div
            className="painting-card-overlay"
            aria-hidden="true"
          />

          {/* Artwork status - top right */}
          {isSold ? (
            <span className="absolute top-3 right-3 z-10 rounded-full bg-brand px-3 py-1.5 text-[10px] font-semibold tracking-wider text-accent-highlight shadow-lg">
              SOLD
            </span>
          ) : hasDiscount ? (
            <span className="absolute top-3 right-3 z-10 rounded-full bg-accent px-3 py-1.5 text-[10px] font-bold tracking-wider text-brand shadow-lg">
              {discountPercent}% OFF
            </span>
          ) : null}

          {/* Additional artwork badge */}
          {/* {badge && !isSold && (
            <span className="absolute top-3 left-3 z-10 rounded-full border border-white/30 bg-brand/80 px-3 py-1.5 text-[9px] font-semibold tracking-wider text-text-primary backdrop-blur-sm">
              {badge}
            </span>
          )} */}
        </div>

        {/* Product information */}
        <div className="painting-card-info">

          <div className="painting-card-heading">
            <h3 className="painting-card-title">
              {title}
            </h3>
          </div>

          {description && (
            <p className="painting-card-description">
              {description}
            </p>
          )}

          {/* Pricing */}
          {price !== null && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold text-brand">
                {formatPrice(price)}
              </span>

              {hasDiscount && (
                <span className="text-xs text-secondary line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
          )}

          {/* Purchase button */}
          <button
            type="button"
            className="painting-card-button disabled:cursor-not-allowed disabled:opacity-60"
            onClick={onAddToCart}
            disabled={isSold}
            aria-label={
              isSold
                ? `${title} is sold`
                : `Add ${title} to cart`
            }
          >
            {isSold ? "Sold Out" : "Add to Cart"}
          </button>

        </div>
      </article>
    );
  }

  // Original category card
  return (
    <article className="art-card">
      <div className="art-image">
        <img
          src={image}
          alt={title}
          loading="lazy"
        />
      </div>

      <p className={`mt-4 text-sm font-medium tracking-wide ${className}`}>
        {title}
      </p>
    </article>
  );
}

export default ArtCard;
