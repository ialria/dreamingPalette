
function ArtCard({ image, title, className="" }) {
  return (
  <article className="art-card">

      <div className="art-image">
        <img
          src={image}
          alt={title}
          loading="lazy"
        />
      </div>

      <p className={`mt-4 text-sm font-medium
                    tracking-wide ${className}`}>
        {title}
      </p>

    </article>
  );
}

export default ArtCard;
