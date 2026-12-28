import { useCart } from "../customHooks/useCart";
import EmptyCart from "../components/EmptyCart";
import { Plus, Minus, Trash2 } from "../components/icons";

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const formatPrice = (price) =>
    `Rs. ${Number(price || 0).toLocaleString("en-PK")}`;

  // Original paintings always count as one piece.
  const getQuantity = (item) => {
    const type = (item.type || item.artworkType || "").toLowerCase();

    return type === "original" ? 1 : item.quantity || 1;
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + getQuantity(item),
    0,
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price || 0) * getQuantity(item),
    0,
  );

  const delivery = 0;
  const total = subtotal + delivery;

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  return (
    <main
      data-header-theme="light"
      data-header-fade="light"
      className="min-h-screen bg-button-text px-5 pb-20 pt-28 text-brand sm:px-6 sm:pt-32 md:pb-24 md:pt-40"
    >
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-9 sm:mb-12">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Your Cart
            <span className="text-primary">.</span>
          </h1>

          <p className="mt-3 text-xs leading-7 text-secondary-dark sm:text-sm">
            A collection of beautiful pieces, waiting to find their home.
          </p>
        </div>

        {/* Cart Layout */}
        <div className="grid items-start gap-9 lg:grid-cols-[1fr_340px] lg:gap-12 xl:grid-cols-[1fr_380px]">
          {/* Cart Items */}
          <section>
            <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider sm:text-base">
                Cart Items
              </h2>

              <span className="text-xs text-secondary sm:text-sm">
                {totalItems} {totalItems === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="divide-y divide-border-subtle">
              {cartItems.map((item) => {
                const type = (
                  item.type ||
                  item.artworkType ||
                  ""
                ).toLowerCase();

                const isOriginal = type === "original";
                const quantity = getQuantity(item);

                return (
                  <article
                    key={item.id}
                    className="flex gap-4 py-5 sm:gap-6 sm:py-7"
                  >
                    {/* Artwork Image */}
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-background-alt sm:h-32 sm:w-32 sm:rounded-2xl">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title || item.name || "Artwork"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-xs text-text-secondary">
                          Artwork
                        </span>
                      )}
                    </div>

                    {/* Artwork Details */}
         
{/* Artwork Details */}
<div className="grid min-w-0 flex-1 grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_120px_120px] sm:gap-5">

  {/* Column 1: Artwork Information */}
  <div className="min-w-0">
    <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.18em] text-secondary sm:text-[10px]">
      {isOriginal ? "Original Artwork" : "Art Print"}
    </p>

    <h3 className="text-sm font-semibold leading-6 text-brand sm:text-base md:text-lg">
      {item.title || item.name}
    </h3>

    <p className="mt-1 text-xs text-secondary-dark">
      {item.dimensions || "Dimensions not specified"}
    </p>

    <p className="mt-1 text-xs text-secondary-dark">
      {isOriginal ? "One of a kind" : "Print"}
    </p>
  </div>

  {/* Column 2: Quantity */}
  <div className="flex items-center justify-center">
    {isOriginal ? (
      <span className="text-xs text-secondary">
        1 piece
      </span>
    ) : (
      <div
        className="flex items-center justify-center gap-3 rounded-full border border-border-subtle px-3 py-1.5"
        aria-label={`Quantity: ${quantity}`}
      >
        <button
          type="button"
          onClick={() => updateQuantity(item.id, -1)}
          disabled={quantity <= 1}
          className="text-secondary transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Decrease quantity"
        >
          <Minus size={14} strokeWidth={1.7} />
        </button>

        <span className="min-w-4 text-center text-xs font-medium tabular-nums text-brand">
          {String(quantity).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={() => updateQuantity(item.id, 1)}
          className="text-secondary transition-colors hover:text-primary"
          aria-label="Increase quantity"
        >
          <Plus size={14} strokeWidth={1.7} />
        </button>
      </div>
    )}
  </div>

  {/* Column 3: Price */}
  <div className="flex items-center justify-start sm:justify-end">
    <p className="text-sm font-semibold text-brand sm:text-base">
      {formatPrice(item.price)}
    </p>
  </div>

</div>


                    {/* Remove Button - Top Right */}
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="ml-0.5 mt-1 shrink-0 self-start text-secondary transition-colors duration-200 hover:text-error"
                      aria-label={`Remove ${item.title || item.name} from cart`}
                      title="Remove item"
                    >
                      <Trash2 size={16} strokeWidth={1.7} />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-28">
            <div className="rounded-2xl border border-border-subtle bg-background-alt p-5 sm:rounded-3xl sm:p-7">
              <h2 className="mb-6 text-base font-semibold uppercase tracking-wider text-text-primary sm:text-lg">
                Order Summary
              </h2>

              {/* Summary Details */}
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3 text-text-secondary">
                  <span>Total Items</span>
                  <span className="font-medium text-text-primary">
                    {String(totalItems).padStart(2, "0")}{" "}
                    {totalItems === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-text-secondary">
                  <span>Subtotal</span>
                  <span className="font-medium text-text-primary">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-text-secondary">
                  <span>Delivery</span>
                  <span className="font-medium text-success">Free</span>
                </div>
              </div>

              {/* Total */}
              <div className="my-6 border-t border-border-subtle pt-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-text-primary sm:text-base">
                    Total
                  </span>

                  <span className="text-lg font-semibold text-text-primary sm:text-xl">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Checkout - UI only for now */}
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-full bg-button-primary px-6 py-3.5 text-xs font-semibold text-button-text opacity-80 sm:py-4 sm:text-sm"
              >
                Proceed to Checkout
              </button>

              <p className="mt-4 text-center text-[10px] leading-6 text-text-secondary sm:text-xs">
                Complimentary delivery on all artwork orders.
              </p>
            </div>

            {/* Small Note */}
            <p className="mt-5 text-center text-xs leading-6 text-secondary-dark">
              Each artwork is delivered unframed, ready for you to style your
              way.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default CartPage;
