import { AiOutlineCar } from "react-icons/ai";

const LocationPin = ({ text }) => (
  <div style={pinStyles}>
    <AiOutlineCar size={30} />
    <p style={textStyles}>{text}</p>
  </div>
);

const pinStyles = {
  display: "flex",
  flexDirection: "column",
  width: "fit-content",
};

const textStyles = {
  margin: "5px 0 0 0",
  size: "1rem",
  fontWeight: "bold",
};

export default LocationPin;
