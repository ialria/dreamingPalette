import img1 from "../assets/heroImage.jpeg"
import img2 from "../assets/swing.jpeg"
import img3 from "../assets/village.jpeg"
import img4 from "../assets/flowerVase.jpeg"
import img5 from "../assets/girl-on-lily-leaf.jpeg"
import img6 from "../assets/girl.jpeg"

function PaletteCollage(){
const paintings=[
    img1, img2, img3, img4, img5, img6,img1,img2,img3
]

 return (
    <div className="palette-wrapper">

      <div className="palette-collage">

        {paintings.map((painting, index) => (
          <div
            key={index}
            className={`palette-tile palette-tile-${index + 1}`}
          >
            <img
              src={painting}
              alt={`Artwork ${index + 1}`}
              loading="lazy"
            />
          </div>
        ))}

      </div>

    </div>
  );
}

export default PaletteCollage