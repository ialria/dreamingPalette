
import { ChevronLeft, ChevronRight } from "lucide-react";

function SliderControls({ direction, onClick }) {
  const isLeft = direction === "left";
  const ArrowIcon = isLeft ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous paintings" : "Next paintings"}
      className="slider-control"
    >
      <ArrowIcon size={22} strokeWidth={1.5} />
    </button>
  );
}

export default SliderControls;
