import { HStack, Radio, RadioGroup, Text } from "@chakra-ui/react";
import { useState } from "react";

// eslint-disable-next-line react/prop-types
const LocalRentalOptions = ({ setter }) => {
  const rentalOptions = [
    {
      value: "4hr_40km",
      label: "4hr / 40Km",
      time: 4,
      distance: 40,
      isDefault: true,
    },
    {
      value: "6hr_60km",
      label: "6hr / 60Km",
      time: 6,
      distance: 60,
      isDefault: false,
    },
    {
      value: "8hr_80km",
      label: "8hr / 80Km",
      time: 8,
      distance: 80,
      isDefault: false,
    },
    {
      value: "12hr_120km",
      label: "12hr / 120Km",
      time: 12,
      distance: 120,
      isDefault: false,
    },
  ];

  // Set initial state to the default value
  const defaultOption = rentalOptions.find((option) => option.isDefault);
  const [selectedValue, setSelectedValue] = useState(
    defaultOption?.value || ""
  );

  const handleSelection = (value) => {
    const selectedOption = rentalOptions.find(
      (option) => option.value === value
    );
    setSelectedValue(value); // Update state to reflect selection
    setter((prev) => ({
      ...prev,
      localRentalTime: selectedOption.time,
      localRentalDistance: selectedOption.distance,
      localRentalType: selectedOption.value,
    }));
  };

  return (
    <RadioGroup onChange={handleSelection} value={selectedValue}>
      <HStack spacing={4}>
        {rentalOptions.map(({ value, label }) => (
          <Radio key={value} value={value}>
            <Text fontWeight={"bold"} fontSize={"xs"}>
              {label}
            </Text>
          </Radio>
        ))}
      </HStack>
    </RadioGroup>
  );
};

export default LocalRentalOptions;
