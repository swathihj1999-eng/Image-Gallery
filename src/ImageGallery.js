import React from "react";
import "./gallery.css";

import im1 from "./ImageGallery/im1.jpg";
import im2 from "./ImageGallery/im2.jpg";
import im3 from "./ImageGallery/im3.jpg";
import im4 from "./ImageGallery/im4.jpg";
import im5 from "./ImageGallery/im5.jpg";
import im6 from "./ImageGallery/im6.jpg";
import im7 from "./ImageGallery/im7.jpg";
import im8 from "./ImageGallery/im8.jpg";
import im9 from "./ImageGallery/im9.jpg";
import im10 from "./ImageGallery/im10.jpg";
import im11 from "./ImageGallery/im11.jpg";
import im12 from "./ImageGallery/im12.jpg";

const images = [
  { id: 1, url: im1, title: "SunRise" },
  { id: 2, url: im2, title: "LakeView" },
  { id: 3, url: im3, title: "Bridge" },
  { id: 4, url: im4, title: "SeaShore" },
  { id: 5, url: im5, title: "Ocean" },
  { id: 6, url: im6, title: "TeaPlantation" },
  { id: 7, url: im7, title: "RustedCar" },
  { id: 8, url: im8, title: "Forest" },
  { id: 9, url: im9, title: "Walkway" },
  { id: 10, url: im10, title: "SkyCrackers" },
  { id: 11, url: im11, title: "Accessories" },
  { id: 12, url: im12, title: "Mountain" }
];

function ImageGallery() {
  return (
    <div className="gallery">
      {images.map((img) => (
        <div key={img.id} className="gallery-card">
          <img src={img.url} alt={img.title} />
          <p>{img.title}</p>
        </div>
      ))}
    </div>
  );
}

export default ImageGallery;
