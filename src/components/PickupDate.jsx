import React from "react";
import { FormControl, FormLabel, Input } from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment-timezone";

const DateInput = ({ data,label,name,value,minDate,maxDate, handleInputChange }) => {
  const handleDateChange = (date) => {
    const formatted = moment(date).format("DD/MM/YYYY");
    handleInputChange({
      target: {
        name: name,
        value: formatted,
      },
    });
  };

  // Convert DD/MM/YYYY string to Date object
//   const parseDate = (str) => {
//     const [day, month, year] = str.split("/");
//     return new Date(year, month - 1, day);
//   };
const parseDate = (str) => {
  if (!str || typeof str !== "string") return null;
  const [day, month, year] = str.split("/");
  if (!day || !month || !year) return null;
  const date = new Date(year, month - 1, day);
  return isNaN(date.getTime()) ? null : date;
};

  return (
    <FormControl>
      <FormLabel color="#666666">{label}</FormLabel>
      <DatePicker
        selected={value? parseDate(value) : null}
        onChange={handleDateChange}
        minDate={minDate ? parseDate(minDate) : new Date()}
        maxDate={maxDate ? parseDate(maxDate) : undefined}
        dateFormat="dd/MM/yyyy" // <-- key part
        customInput={<Input variant="flushed" />}
        placeholderText="dd/mm/yyyy"
      />
    </FormControl>
  );
};

export default DateInput;
