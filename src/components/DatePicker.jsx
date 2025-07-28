import { useState, useRef } from "react";
import { FormControl, FormLabel, Input, InputGroup } from "@chakra-ui/react";

const DateInput = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const dateInputRef = useRef(null); // Ref for the hidden date picker

  const handleInputChange = (event) => {
    const date = new Date(event.target.value);
    setSelectedDate(date);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <FormControl>
      <FormLabel htmlFor="pickupdate">Pickup Date</FormLabel>
      <InputGroup>
        {/* Formatted Text Input */}
        <Input
          type="text"
          id="formattedPickupdate"
          value={formatDate(selectedDate)}
          readOnly
          cursor="pointer"
          onClick={() => dateInputRef.current.showPicker()}
        />
        <Input
          ref={dateInputRef}
          type="date"
          id="pickupdate"
          name="pickupdate"
          value={selectedDate.toISOString().split("T")[0]}
          min={new Date().toISOString().split("T")[0]}
          onChange={handleInputChange}
          style={{
            position: "absolute",
            opacity: 0,
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
          }}
        />
      </InputGroup>
    </FormControl>
  );
};

export default DateInput;
