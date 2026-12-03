import { Link } from "react-router-dom";

const baseStyle =
  "inline-flex items-center justify-center gap-2 transition-all duration-300 rounded-full px-6 py-3.5 text-sm";

const variants = {
  hero: "relative z-20 mt-8 bg-accent tracking-[0.12em] text-text-inverse font-[500] ",

  artist:
    "relative mt-8 bg-accent-cool uppercase tracking-[0.12em] hover:bg-success hover:text-white",

  primary:
    "group w-full bg-accent font-semibold text-background hover:-translate-y-1 hover:bg-text-accent sm:w-auto",

  secondary:
    "w-full border border-primary-subtle/50 bg-transparent font-medium text-text-primary hover:-translate-y-1 hover:border-accent hover:bg-surface sm:w-auto",
};

function LinkButton({to,children,icon,iconPosition="right",className="", variant="primary"}){
return <Link to={to} className={`${baseStyle} ${className} ${variants[variant]}`}>
    {iconPosition==="left" && icon}
{children}
{iconPosition === "right" && icon}
</Link>
}

export default LinkButton;