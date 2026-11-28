
function ArtCard({
  image,
  title,
  description = "",
  price = "",
  badge = "",
  className = "",
  variant = "category",
  onAddToCart,
}) {
  if (variant === "painting") {
    return (
      <article className="painting-card">
        {/* Painting image */}
        <div className="painting-card-image">
          <img
            src={image}
            alt={title}
            loading="lazy"
          />

          {/* Subtle overlay, mainly visible on desktop hover */}
          <div
            className="painting-card-overlay"
            aria-hidden="true"
          />
        </div>

        {/* Product information below the painting */}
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
              {price && (
              <span className="painting-card-price">
                {price}
              </span>
            )}

          
          <button
            type="button"
            className="painting-card-button"
            onClick={() => onAddToCart?.(title)}
          >
            Add to cart
          </button>

          {badge && (
            <span className="painting-card-badge">
              {badge}
            </span>
          )}

        </div>
      </article>
    );
  }

  // Original category card
  return (
    <article className="art-card ">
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
