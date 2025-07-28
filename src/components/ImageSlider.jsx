import { Image } from "@chakra-ui/react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const ImageSlider = ({ slides }) => {
  return (
    <Carousel infiniteLoop>
      {slides.map((image) => {
        return <Image src={image} height="auto" width="800px" />;
      })}
    </Carousel>
  );
};

export default ImageSlider;
