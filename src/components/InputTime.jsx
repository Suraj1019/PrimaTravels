/* eslint-disable react/prop-types */
import { FormControl, FormLabel, Select } from "@chakra-ui/react";
// import moment from "moment";
import momentTz from "moment-timezone";

const InputTime = ({ handleInputChange, data, name,label,variant }) => {
  // Generate available time slots in 15-minute intervals
  function generateTimeSlots() {
    const times = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 15) {
        times.push(
          `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
        );
      }
    }
    return times;
  }
  // Function to get nearest 15-minute time slot
  function getNearest15MinuteTime() {
    let now = momentTz().tz("Asia/Kolkata").add(30, "minutes");

    let minutes = Math.ceil(now.minutes() / 15) * 15;

    if (minutes === 60) {
      now.add(1, "hour");
      minutes = 0;
    }

    return now.format(`HH:${String(minutes).padStart(2, "0")}`);
  }

  return (
    <FormControl>
      <FormLabel htmlFor={name} color={"#666666"}>{label}</FormLabel>
      <Select
        id={name}
        name={name}
        value={data.name}
        onChange={handleInputChange}
        variant={variant}
        h={"56px"}
      >
        {generateTimeSlots().map((time) => {
          const todayIST = momentTz().tz("Asia/Kolkata").format("YYYY-MM-DD");
          const timeIST = momentTz.tz(time, "HH:mm", "Asia/Kolkata");
          const nearestIST = momentTz.tz(
            getNearest15MinuteTime(),
            "HH:mm",
            "Asia/Kolkata"
          );

          // Restrict times before current time if today
          if (data.pickupdate === todayIST && timeIST.isBefore(nearestIST)) {
            return null; // Skip this time slot
          }

          return (
            <option key={time} value={time}>
              {time}
            </option>
          );
        })}
      </Select>
    </FormControl>
  );
};

export default InputTime;
