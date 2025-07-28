import {
  HStack,
  useRadioGroup,
  Box,
  useRadio,
  chakra,
  Button,
  Flex,
  FormLabel,
  FormControl,
  Input,
  Select,
  Checkbox,
  Grid,
  Text,
} from "@chakra-ui/react";
import PropTypes from "prop-types";
import InputWithSuggestion from "../../components/InputWithSuggestion";
import cities from "../../constants/cities.json";
import airports from "../../constants/airports.json";
import { useEffect, useRef, useState } from "react";
import PickupTime from "../../components/PickupTime";
// import DateInput from "../../components/DatePicker";
import moment from "moment-timezone";
import { LuArrowUpDown } from "react-icons/lu";
import InputSuggestionWithExposeRef from "../../components/InputSuggestionWithExposeRef";
import { RiSearchLine } from "react-icons/ri";
import { CgAddR } from "react-icons/cg";
import DateInput from "../../components/PickupDate";

const Form = ({ data, setData, handleSubmit, formRef }) => {
  const [isHovered, setIsHovered] = useState(false);
  const CustomRadio = ({ name, radioProps }) => {
    CustomRadio.propTypes = {
      name: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      radioProps: PropTypes.object.isRequired,
    };
    const { state, getInputProps, getRadioProps, htmlProps } =
      useRadio(radioProps);

    return (
      <chakra.label
        {...htmlProps}
        cursor="pointer"
        display="flex"
        alignItems="center"
        borderRadius="50"
        p={2}
        transition="all 0.2s ease-in-out"
      // bgColor={state.isChecked ? "gray.100" : "transparent"}
      // _hover={{ bgColor: "gray.50" }}
      >
        <input {...getInputProps()} hidden />
        {/* <Box
          {...getRadioProps()}
          display="flex"
          alignItems="center"
          justifyContent="center"
          bgColor={state.isChecked ? "#1814F3" : "white"}
          rounded="full"
          w="16px"
          h="16px"
          mr={2}
          transition="background-color 0.2s ease-in-out"
        /> */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          w="24px"
          h="24px"
          mr={2}
        >
          <Box
            border="2px solid"
            borderColor={state.isChecked ? "#1814F3" : "#CBD5E0"} // fallback when not checked
            borderRadius="full"
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="100%"
            h="100%"
            bg="white"
            p="3.1px"
            boxSizing="border-box"
            transition="border-color 0.2s ease-in-out"
          >
            {state.isChecked && (
              <Box
                w="16px"
                h="16px"
                bg="#1814F3"
                borderRadius="full"
                // shadow={"#1814F3"}
                boxShadow="0 0 15px #1814F3"
                transition="background-color 0.2s ease-in-out"
              />
            )}
          </Box>
        </Box>
        <Box
          fontSize="sm"
          fontWeight={"500"}
          color={state.isChecked ? "#1814F3" : "#000914"}
          transition="font-weight 0.2s ease-in-out"
        >
          {name}
        </Box>
      </chakra.label>
    );
  };

  // const radioOptions = [
  //   { name: "Outstation One way", value: "OW" },
  //   // { name: "Outstation Round Trip", value: "RT" },
  //   { name: "Airport", value: "AT" },
  //   { name: "Local", value: "LR" },
  //   { name: "Hourly Rental", value: "HR" },
  // ];
  const radioOptions = [
    { name: "Outstation", value: "OW" },
    // { name: "Outstation Round Trip", value: "RT" },
    { name: "Local", value: "LR" },
    { name: "Airport", value: "AT" },
    { name: "Hourly Rental", value: "HR" },
  ];

  const fromRef = useRef();
  const toRef = useRef();
  const dateRef = useRef();
  //handle swap
  const swapFromAndTo = () => {
    const fromVal = fromRef.current?.getValue();
    const toVal = toRef.current?.getValue();
    console.log(fromVal);
    console.log(toVal);

    fromRef.current?.setValue(toVal);
    toRef.current?.setValue(fromVal);
  };


  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newData = { ...data, [name]: value };

    if (name === "pickupdate") {
      // Convert values to IST
      const pickupdateIST = moment.tz(value, "YYYY-MM-DD", "Asia/Kolkata");
      const returndateIST = moment.tz(
        data.returndate,
        "YYYY-MM-DD",
        "Asia/Kolkata"
      );
      const todayIST = moment().tz("Asia/Kolkata").format("YYYY-MM-DD");

      // Auto-update dependent fields
      if (pickupdateIST.isAfter(returndateIST)) {
        newData.returndate = ""; // Reset return date if invalid
      }

      if (pickupdateIST.format("YYYY-MM-DD") === todayIST) {
        newData.pickuptime = getNearest15MinuteTime(); // Reset pickup time if today
      }
    }

    if (
      name === "returndate" &&
      moment
        .tz(value, "YYYY-MM-DD", "Asia/Kolkata")
        .isBefore(moment.tz(data.pickupdate, "YYYY-MM-DD", "Asia/Kolkata"))
    ) {
      return;
    }

    setData(newData);
  };

  // Handle Radio Button Change
  const handleChange = (value) => {
    setData((prevData) => ({
      ...prevData,
      tripType: value,
    }));
  };

  // Function to get nearest 15-minute time slot
  function getNearest15MinuteTime() {
    let now = moment().local().add(30, "minutes");
    let minutes = Math.ceil(now.minutes() / 15) * 15;

    if (minutes === 60) {
      now.add(1, "hour");
      minutes = 0;
    }

    return now.format(`HH:${String(minutes).padStart(2, "0")}`);
  }

  // Chakra's useRadioGroup Hook
  const { getRadioProps, getRootProps } = useRadioGroup({
    defaultValue: data?.tripType || "OW",
    name: "tripType",
    onChange: handleChange,
  });

  useEffect(() => {
    setData((prevData) => ({
      ...prevData,
      tripType: data?.tripType || "OW",
      airportTripType: data?.airportTripType || "PFA",
    }));
  }, []);

  return (
    <Box px={6} py={8} bg="white" borderRadius={"2xl"} h="110%" position="relative">
      <form onSubmit={handleSubmit} ref={formRef}>
        <Flex flexDir="column" gap={4} alignItems="stretch" h="100%">
          {/* Radio Buttons */}
          <Box mb={4} {...getRootProps()}>
            <HStack spacing={{ base: 2, md: 4 }} flexWrap="wrap" w={"100%"}>
              {radioOptions.map((option) => (
                <CustomRadio
                  key={option.value}
                  name={option.name}
                  value={option.value}
                  radioProps={getRadioProps({ value: option.value })}
                />
              ))}
            </HStack>
          </Box>

          {data?.tripType === "RT" || data?.tripType === "OW" ? (
            <>
              {/* From Input */}
              <InputSuggestionWithExposeRef
                ref={fromRef}
                name="from"
                label="From"
                placeholder="Enter Start Location"
                tripType={data?.tripType || "OW"}
                data={cities}
              />
              <Button position={"absolute"} border={"2px solid #1814F3"} bg={"white"} borderRadius={"full"} p={2} right={28} top={36} onClick={swapFromAndTo} onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                _hover={{ bg: "#1814F3" }}>
                <LuArrowUpDown color={isHovered ? "white" : "#1814F3"} />
              </Button>
              {/* To Input */}
              <InputSuggestionWithExposeRef
                ref={toRef}
                name="to"
                label="To"
                placeholder="Enter To Location"
                data={cities}
                tripType={data?.tripType || "OW"}
              />

              <Flex gap={1} alignItems={"center"}>
                {" "}
                <CgAddR color="#1814F3" /> <Text color={"#1814F3"}>Add Stops</Text>
              </Flex>
              {/* <Flex gap={0} w="100%" justifyContent="space-between"> */}
              {/* Pickup Date */}
              <Grid gridGap={0}
                templateColumns={{
                  base: "repeat(4, 1fr)",
                  md: "repeat(4,1fr))",
                }}>
                {/* <FormControl>
                  <FormLabel htmlFor="pickupdate" color={"#666666"}>Pickup Date</FormLabel>
                  <Input
                  ref={dateRef}

                    type="date"
                    id="pickupdate"
                    name="pickupdate"
                    required
                    variant={"flushed"}
                    value={data.pickupdate}
                    min={moment().tz("Asia/Kolkata").format("YYYY-MM-DD")}
                    max={data.returndate || undefined} // Max return date if applicable
                    onChange={handleInputChange}
                     onClick={() => dateRef.current?.showPicker?.()}
                  />
                </FormControl> */}
                {/* <FormControl>
                  <FormLabel htmlFor="pickupdate" color="#666666">Pickup Date</FormLabel>
                  <Input
                    ref={dateRef}
                    type="date"
                    id="pickupdate"
                    name="pickupdate"
                    required
                    variant="flushed"
                    value={data.pickupdate}
                    min={moment().tz("Asia/Kolkata").format("YYYY-MM-DD")}
                    max={data.returndate || undefined}
                    onChange={handleInputChange}
                    onClick={() => dateRef.current?.showPicker?.()} // For some browsers
                  />
                </FormControl> */}


                <DateInput data={data} label="Pickup Date" value={data.pickupdate} name={"pickupdate"} handleInputChange={handleInputChange} maxDate={data.returndate} />
                <PickupTime data={data} handleInputChange={handleInputChange} />

                {/* Return Date (Only for Round Trip) */}
                {data.tripType === "RT" && (
                <DateInput data={data} label="Return Date" value={data.returndate} name={"returndate"} handleInputChange={handleInputChange} minDate={data.pickupdate} maxDate={data.returndate} />
                  // <FormControl>
                  //   <FormLabel htmlFor="returndate" color={"#666666"}>Return Date</FormLabel>
                  //   <Input
                  //     type="date"
                  //     id="returndate"
                  //     required
                  //     name="returndate"
                  //     value={data.returndate}
                  //     min={data.pickupdate} // Cannot be before pickup date
                  //     onChange={handleInputChange}
                  //     variant={"flushed"}
                  //   />
                  // </FormControl>
                )}
                <Checkbox flexDirection="row-reverse" pr={2} onChange={(e) => handleChange(e.target.checked ? "RT" : "OW")} color={"#666666"}>
                  Round Trip
                </Checkbox>
              </Grid>
              {/* </Flex> */}
            </>
          ) : data?.tripType === "AT" ? (
            <>
              <FormControl>
                <FormLabel htmlFor="airportTripType" color={"#666666"}>Trip</FormLabel>
                <Select name="airportTripType" onChange={handleInputChange} variant={"flushed"}>
                  <option value="PFA">Pickup From Airport</option>
                  <option value="DTA">Drop At Airport</option>
                </Select>
              </FormControl>
              <InputWithSuggestion
                name={"from"}
                placeholder={"From"}
                tripType={data?.tripType || "AT"}
                filter={data.airportTripType == "PFA" ? "airport" : "address"}
                data={airports}
              />
              <InputWithSuggestion
                name={"to"}
                placeholder={"To"}
                tripType={data?.tripType || "AT"}
                filter={data.airportTripType == "DTA" ? "airport" : "address"}
                data={airports}
              />
              <Flex gap={4} w="100%" justifyContent="space-between">
                <FormControl>
                  <FormLabel htmlFor="pickupdate" color={"#666666"}>Pickup Date</FormLabel>
                  <Input
                    type="date"
                    id="pickupdate"
                    name="pickupdate"
                    required
                    min={moment().tz("Asia/Kolkata").format("YYYY-MM-DD")}
                    onChange={handleInputChange}
                    variant={"flushed"}
                  />
                </FormControl>
                <PickupTime data={data} handleInputChange={handleInputChange} />
              </Flex>
            </>
          ) : data?.tripType === "LR" ? (
            <>
              <InputWithSuggestion
                name={"from"}
                placeholder="Pickup Location"
                data={cities}
              />
              <Flex gap={4} w="100%" justifyContent="space-between">
                <FormControl>
                  <FormLabel htmlFor="pickupdate" color={"#666666"}>Pickup Date</FormLabel>
                  <Input
                    type="date"
                    id="pickupdate"
                    name="pickupdate"
                    required
                    min={moment().tz("Asia/Kolkata").format("YYYY-MM-DD")}
                    onChange={handleInputChange}
                    variant={"flushed"}
                  />
                </FormControl>
                <PickupTime data={data} handleInputChange={handleInputChange} />
              </Flex>
            </>
          ) : (
            <></>
          )}

          {/* Submit Button */}
          <Flex justifyContent={"flex-start"} mt={4} mb={-14} w="100%">
            <Button type="submit" size="md" w="150px" borderRadius={"lg"}>
              <RiSearchLine fontSize={"1.5rem"} /><Text p={2}>Search</Text>
            </Button>
          </Flex>
        </Flex>
      </form>
    </Box>
  );
};
Form.propTypes = {
  data: PropTypes.object.isRequired,
  setData: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  formRef: PropTypes.object.isRequired,
};

export default Form;
