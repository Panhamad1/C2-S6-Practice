import React from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [trackingIndex, setTrackingIndex] = React.useState(0);
  /* You will need to hanle the click on left and right button */
  /* You will need to manage the cases when we are on the last image or first image*/
  function prevImage() {
    if (trackingIndex === 0) {
      setTrackingIndex(images.length - 1);
    } else {
      setTrackingIndex(trackingIndex - 1);
    }
  }

  function nextImage() {
    if (trackingIndex === images.length - 1) {
      setTrackingIndex(0);
    } else {
      setTrackingIndex(trackingIndex + 1);
    }
  }
  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={prevImage}/>

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[trackingIndex].src} alt={images[trackingIndex].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={nextImage}/>
    </div>
  );
};



