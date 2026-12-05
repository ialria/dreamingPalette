import img1 from "../assets/heroImage.jpeg"
import img2 from "../assets/girl-on-lily-leaf.jpeg"
import { Link } from "react-router-dom"

function CollectionPage() {
  return (
   < section data-header-theme="light" data-header-fade="var(--color-button-text)" className="pt-24 pb-18 px-10 border bg-button-text ">
    <h1 className="text-background text-center font-semibold text-4xl  mb-12" aria-labelledby="Collection -heading">Our Collections</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl mx-auto items-center">
      <div className="collection-wrapper">
 <Link to="/original-paintings">
      <article className="collection-card">
        <img src={img1} alt="Collection Original Paintings" className="collection-image"></img>
      <div className="collection-overlay"></div>


      </article></Link>
<div className="collection-content mt-3">
  <h2 className="text-button-primary font-extrabold text-2xl tracking-[0.12em]">Original Artworks</h2>
  <p className="text-primary-light text-sm my-2">	Every brushstroke tells a story. Find the original piece that speaks to you.</p>
  <Link to="/original-paintings" className="text-text-muted hover:text-accent">View Collection</Link>
</div>
      </div>
  
  <div className="collection-wrapper">
    <Link to="/prints">      <article className="collection-card">
        <img src={img2} alt="Collection Prints" className="collection-image"></img>
      <div className="collection-overlay"></div>

      </article>
</Link>
<div className="collection-content mt-3">
  <h2 className="text-button-primary font-extrabold text-2xl tracking-[0.12em]">Prints</h2>
  <p className="text-primary-light text-sm my-2">	A little piece of the artist's imagination, made for your walls.</p>
  <Link to="/original-paintings" className="text-text-muted hover:text-accent">View Collection</Link>
</div>
  </div>
  

    </div>
   </section>
  )
}
  
  export default CollectionPage