
function GalleryCard({
  image,
  title,
  description = "",
  price = null,
  originalPrice = null,
  isSold = false,
  isNew,
  onAddToCart,
}) {
  const hasDiscount =
    price !== null &&
    originalPrice !== null &&
    originalPrice > price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((originalPrice - price) / originalPrice) * 100
      )
    : 0;

  const formatPrice = (amount) =>
    `Rs. ${amount.toLocaleString("en-PK")}`;

  return (
    <article className="gallery-card">

      {/* Artwork image */}
      <div className="gallery-card-image">
        <img
          src={image}
          alt={title}
          loading="lazy"
        />

        {/* Artwork status ribbon */}
        {isSold ? (
          <span className="gallery-card-ribbon gallery-card-ribbon--sold">
            SOLD
          </span>
        ) : hasDiscount ? (
          <span className="gallery-card-ribbon gallery-card-ribbon--discount">
            {discountPercent}% OFF
          </span>
        ) : null}

        
        {isNew && (
  <span className="gallery-card-new-badge">
    New
  </span>
)}
      </div>

      {/* Artwork information */}
      <div className="gallery-card-info">

        {/* Title */}
        <h3 className="gallery-card-title">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="gallery-card-description">
            {description}
          </p>
        )}

        {/* Pricing */}
        {price !== null && (
          <div className="gallery-card-pricing">

            <span className="gallery-card-price">
              {formatPrice(price)}
            </span>

            {hasDiscount && (
              <span className="gallery-card-original-price">
                {formatPrice(originalPrice)}
              </span>
            )}

          </div>
        )}

        {/* Purchase button */}
        <button
          type="button"
          className="gallery-card-button"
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

export default GalleryCard;
