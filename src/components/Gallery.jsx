import { useState, useEffect } from "react";

import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";
import img9 from "../assets/img9.jpeg";
import img10 from "../assets/img10.jpeg";
import img11 from "../assets/img11.jpeg";
import img12 from "../assets/img12.jpeg";

const photos = [
  img1,img2,img3,img4,img5,img6,
  img7,img8,img9,img10,img11,img12
];

function Gallery() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) =>
        (prev + 1) % photos.length
      );

    }, 2500);

    return () => clearInterval(timer);

  }, []);

  return (
    <div className="text-center py-10">

      <h2 className="text-4xl font-bold text-pink-500 mb-6">
        📸 Our Memories
      </h2>

      <img
        src={photos[current]}
        alt="memory"
        className="w-80 h-[500px] object-cover rounded-3xl shadow-xl mx-auto"
      />

      <p className="mt-4 font-semibold">
        {current + 1} / {photos.length}
      </p>

    </div>
  );
}

export default Gallery;