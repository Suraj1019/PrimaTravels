/* eslint-disable react/prop-types */
import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  Input,
  Text,
  Switch,
  Select,
  VStack,
  Textarea,
  IconButton,
  Image,
  FormLabel,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionIcon,
  AccordionPanel,
  FormControl,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { FaRegImage } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";
import FloatingLabelInput from "../../../components/FloatInput";
import MultiSelect from "../../../components/MultiSelect";
import LabelInput from "../../../components/Input";
import InputAndDragAndDrop from "../../../components/InputWithDragAndDrop";

const Form = ({ data, setData, handleSubmit, formRef }) => {
  const [preview, setPreview] = useState(null);
  const fuelTypes = ["Electric", "Diesel", "Petrol", "CNG"];
  const [localRentals, setLocalRentals] = useState([
    {
      durationHours: 0,
      includedKm: 0,
      price: 0,
      extraKmRate: 0,
      extraHourRate: 0,
      nightAllowanceCharge: 0,
    },
  ]);

  const [outStationOneWay, setOutStationOneWay] = useState({
    baseFare: 0,
    perKmRate: 0,
    extraKmRate: 0,
    driverCharge: 0,
    waitingCharge: 0,
    nightCharge: 0,
    tollCharge: 0,
    minimumKmPerDay: 0,
  });

  const [outStationRoundTrip, setOutStationRoundTrip] = useState({
    baseFare: 0,
    extraKmRate: 0,
    driverCharge: 0,
    waitingCharge: 0,
    nightCharge: 0,
    tollCharge: 0,
    minimumKmPerDay: 0,
  });

  const [airportTransfer, setAirportTransfer] = useState({
    baseFare: 0,
    perKmRate: 0,
    airportSurcharge: 0,
    driverCharge: 0,
    waitingCharge: 0,
    nightCharge: 0,
    tollCharge: 0,
    minimumKmPerDay: 0,
  });

  const [premium, setPremium] = useState({
    isPremium: false,
    premiumSurcharge: 0,
    addons: [],
  });

  const [discount, setDiscount] = useState({
    isDiscountApply: false,
    discount: 0,
    discountStartDate: null,
    discountEndDate: null,
  });

  const [surcharges, setSurcharges] = useState({
    isSurchargeApply: false,
    surCharge: 0,
    surchargeStartDate: null,
    surchargeEndDate: null,
  });

  const fieldConfig = {
    outstationRoundTrip: [
      // {
      //   name: "baseFare",
      //   placeholder: "Base Fare",
      //   type: "text",
      //   isRequired: true,
      // },
      {
        name: "perKmRate",
        placeholder: "Per Kilometre Rate",
        type: "number",
        isRequired: true,
      },
      {
        name: "extraKmRate",
        placeholder: "Extra Kilometre Rate",
        type: "number",
        isRequired: true,
      },
      {
        name: "driverCharge",
        placeholder: "Driver Charge / Day",
        type: "number",
        isRequired: false,
      },
      {
        name: "waitingCharge",
        placeholder: "Waiting Charge / Hour",
        type: "number",
        isRequired: false,
      },
      {
        name: "nightCharge",
        placeholder: "Night Charge / Day",
        type: "number",
        isRequired: false,
      },
      {
        name: "nightAllowanceCharge",
        placeholder: "Night Allowance Charge",
        type: "number",
        isRequired: false,
      },
      {
        name: "tollCharge",
        placeholder: "Toll Charges / KM",
        type: "number",
        isRequired: false,
      },
      {
        name: "minimumKmPerDay",
        placeholder: "Minimum Kilometres / Day",
        type: "number",
        isRequired: true,
      },
    ],
    outstationOneWay: [
      // {
      //   name: "baseFare",
      //   placeholder: "Base Fare",
      //   type: "text",
      //   isRequired: true,
      // },
      {
        name: "perKmRate",
        placeholder: "Per Kilometre Rate",
        type: "number",
        isRequired: true,
      },
      {
        name: "extraKmRate",
        placeholder: "Extra Kilometre Rate",
        type: "number",
        isRequired: true,
      },
      {
        name: "driverCharge",
        placeholder: "Driver Charge / Day",
        type: "number",
        isRequired: false,
      },
      {
        name: "waitingCharge",
        placeholder: "Waiting Charge / Hour",
        type: "number",
        isRequired: false,
      },
      {
        name: "nightCharge",
        placeholder: "Night Charge / Night",
        type: "number",
        isRequired: false,
      },
      {
        name: "nightAllowanceCharge",
        placeholder: "Night Allowance Charge",
        type: "number",
        isRequired: false,
      },
      {
        name: "tollCharge",
        placeholder: "Toll Charges / KM",
        type: "number",
        isRequired: false,
      },
      {
        name: "minimumKmPerDay",
        placeholder: "Minimum Kilometres / Day",
        type: "number",
        isRequired: true,
      },
    ],
    airportTransfer: [
      // {
      //   name: "baseFare",
      //   placeholder: "Base Fare",
      //   type: "text",
      //   isRequired: true,
      // },
      {
        name: "perKmRate",
        placeholder: "Per Kilometre Rate",
        type: "number",
        isRequired: true,
      },
      {
        name: "extraKmRate",
        placeholder: "Extra Kilometre Rate",
        type: "number",
        isRequired: true,
      },
      {
        name: "driverCharge",
        placeholder: "Driver Charge / Day",
        type: "number",
        isRequired: false,
      },
      {
        name: "waitingCharge",
        placeholder: "Waiting Charge / Hour",
        type: "number",
        isRequired: false,
      },
      {
        name: "nightCharge",
        placeholder: "Night Charge / Night",
        type: "number",
        isRequired: false,
      },
      {
        name: "nightAllowanceCharge",
        placeholder: "Night Allowance Charge",
        type: "number",
        isRequired: false,
      },
      {
        name: "tollCharge",
        placeholder: "Toll Charges / KM",
        type: "number",
        isRequired: false,
      },
      {
        name: "minimumKmPerDay",
        placeholder: "Minimum Kilometres / Day",
        type: "number",
        isRequired: true,
      },
    ],
  };

  const handleInputChange = (e, whereToSet) => {
    const { name, value } = e.target;
    if (whereToSet) {
      whereToSet((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    } else {
      setData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setPreview(imageURL);
      setData((prevData) => ({
        ...prevData,
        [e.target.name]: file,
      }));
    }
  };

  const handleRemovePreview = () => {
    setPreview(null);
  };

  const handleAddLocalRental = () => {
    setLocalRentals((prev) => [
      ...prev,
      {
        durationHours: 0,
        includedKm: 0,
        price: 0,
        extraKmRate: 0,
        extraHourRate: 0,
        nightAllowanceCharge: 0,
      },
    ]);
  };

  const handleRemoveLocalRental = (index) => {
    setLocalRentals((prev) => prev.filter((_, i) => i !== index));
  };

  const handleLocalRentalChange = (index, name, value) => {
    setLocalRentals((prev) =>
      prev.map((rental, i) =>
        i === index ? { ...rental, [name]: value } : rental
      )
    );
  };

  const renderPricingFields = (fields, whereToSet, whereToGetValue) => {
    return fields?.map((field, index) => (
      <GridItem key={field?.name || index}>
        <LabelInput
          placeholder={`Enter ` + field?.placeholder}
          label={field?.placeholder}
          name={field?.name}
          type={field?.type}
          value={whereToGetValue?.[field?.name] || ""}
          onChange={(e) => handleInputChange(e, whereToSet)}
          isRequired={field?.isRequired || true}
        />
      </GridItem>
    ));
  };

  const configForPriceFields = [
    {
      heading: "Outstation One Way",
      whereToSet: setOutStationOneWay,
      key: "outstationOneWay",
      whereToGetValue: outStationOneWay,
    },
    {
      heading: "Outstation Round Trip",
      whereToSet: setOutStationRoundTrip,
      key: "outstationRoundTrip",
      whereToGetValue: outStationRoundTrip,
    },
    {
      heading: "Airport Transfer",
      whereToSet: setAirportTransfer,
      key: "airportTransfer",
      whereToGetValue: airportTransfer,
    },
  ];

  useEffect(() => {
    setPreview(data?.images);
  }, [data?.images]);

  useEffect(() => {
    if (data?.pricing?.localRental) {
      setLocalRentals(data?.pricing?.localRental);
    }

    if (data?.pricing?.outstationOneWay) {
      setOutStationOneWay(data?.pricing?.outstationOneWay);
    }

    if (data?.pricing?.outstationRoundTrip) {
      setOutStationRoundTrip(data?.pricing?.outstationRoundTrip);
    }

    if (data?.pricing?.airportTransfer) {
      setAirportTransfer(data?.pricing?.airportTransfer);
    }

    if (data?.premium) {
      setPremium(data?.premium);
    }

    if (data?.discount) {
      setDiscount(data?.discount);
    }

    if (data?.surcharges) {
      setSurcharges(data?.surcharges);
    }
  }, [data]);

  return (
    <Box >
      <form
        ref={formRef}
        onSubmit={(e) =>
          handleSubmit(
            e,
            localRentals,
            outStationOneWay,
            outStationRoundTrip,
            airportTransfer,
            premium,
            discount,
            surcharges
          )
        }
      >

        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>

          <Heading fontSize="lg" mb={1} color={"#1A202C"}>
            Basic Information
          </Heading>
          <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 1 of 3</Text>
          </Flex>
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(4,1fr)",
            }}
            gap={4}
            mb={6}
          >
            <GridItem pos={"relative"}>
              <LabelInput
                placeholder="Segment Name (Hatchback,Sedan..)"
                label="Segment Name"
                name="segmentName"
                value={data?.segmentName || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
              {/* <FloatingLabelInput
                placeholder="Segment Name (Hatchback,Sedan..)"
                name="segmentName"
                value={data?.segmentName || ""}
                onChange={handleInputChange}
                isRequired={true}
              /> */}
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder="Enter Description"
                label="Description"
                name="description"
                value={data?.description || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
              {/* <FloatingLabelInput
                placeholder="Description"
                name="description"
                value={data?.description || ""}
                onChange={handleInputChange}
                isRequired={true}
              /> */}
            </GridItem>
            <GridItem colSpan={2}></GridItem>
            <GridItem>
              <LabelInput
                placeholder="Enter Vehicle Type"
                label="Vehicle Type"
                name="vehicleTypes"
                value={data?.vehicleTypes || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
              {/* <FloatingLabelInput
                name="vehicleTypes"
                value={data?.vehicleTypes || ""}
                placeholder={"Vehicle Type"}
                onChange={handleInputChange}
                isRequired={true}
              /> */}
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder="Enter Luggage Capacity"
                label="Luggage Capacity"
                name="luggageCapacity"
                value={data?.luggageCapacity || ""}
                onChange={handleInputChange}
                isRequired={true}
                type={"number"}
              />
              {/* <FloatingLabelInput
                placeholder="Luggage Capacity"
                name="luggageCapacity"
                type={"number"}
                value={data?.luggageCapacity || ""}
                onChange={handleInputChange}
                isRequired={true}
              /> */}
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder="Enter Passenger Capacity"
                label="Passenger Capacity"
                name="passengerCapacity"
                value={data?.passengerCapacity || ""}
                onChange={handleInputChange}
                isRequired={true}
                type={"number"}
              />
              {/* <FloatingLabelInput
                placeholder="Passenger Capacity"
                name="passengerCapacity"
                type={"number"}
                value={data?.passengerCapacity || ""}
                onChange={handleInputChange}
                isRequired={true}
              /> */}
            </GridItem>

            <GridItem>
              <MultiSelect
                value={data?.fuelTypes || []}
                name={"fuelTypes"}
                listvalue={fuelTypes}
                onChangeHandler={handleInputChange}
              />
            </GridItem>
            <GridItem >

              {/* <FormControl>
                <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"amenities"}>{"Amenities"}</FormLabel>
                <Textarea
                  value={data?.amenities || ""}
                  placeholder="Amenities use comma separated values"
                  // w={"50%"}
                  borderRadius={"lg"}
                  // borderColor={"gray.500"}
                  name="amenities"
                  onChange={handleInputChange}
                  variant={"filled"}
                  resize="none"
                />
              </FormControl> */}
              <LabelInput
                placeholder="Enter Amenities"
                label="Amenities"
                name="amenities"
                value={data?.amenities || ""}
                onChange={handleInputChange}
                isRequired={true}
              // type={"number"}
              />
            </GridItem>

            {/* <GridItem colSpan={{ base: 1, md: 2 }}>
              <Textarea
                placeholder="Amenities use comma separated values"
                name="amenities"
                value={data?.amenities || ""}
                borderRadius="0"
                required
                onChange={handleInputChange}
              />
            </GridItem> */}
          </Grid>
        </Box>

        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>

          {/* Pricing and Rates Section */}
           <Flex justifyContent={"space-between"}  mb={6}>
          <Heading fontSize="md">
            Pricing And Rates
          </Heading>
            {/* <Text color={"#90A3BF"}>Please Basic Info</Text> */}
            <Text color={"#90A3BF"} fontSize={"0.875rem"} letterSpacing={0}>Step 2 of 3</Text>
          </Flex>
          {configForPriceFields?.map((field) => (
            <Accordion key={field.heading} allowToggle w="100%" // Let parent control width
            >
              <AccordionItem mb={4} border="none" >
                {({ isExpanded }) => (
                  <Box
                    border="1px solid #CBD5E0"
                    borderRadius="md"
                    w={isExpanded ? "100%" : "25%"}
                    transition="height width 0.3s ease">
                    <AccordionButton w={"100%"}>
                      <Box
                        flex="1"
                        textAlign="left"
                        fontSize="1rem !important"
                        color="#1A202C !important"
                      >
                        {field.heading}
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel>
                      <Grid
                        templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                        templateRows={"1fr"}
                        gap={4}
                        mb={6}
                      >
                        {renderPricingFields(
                          fieldConfig[field.key],
                          field.whereToSet,
                          field.whereToGetValue
                        )}
                      </Grid>
                    </AccordionPanel>
                  </Box>)}
              </AccordionItem>
            </Accordion>
          ))}

          {localRentals?.map((rental, index) => (
            <Accordion allowToggle key={index} w="100%">
              <AccordionItem mb={4} border="none">
                {({ isExpanded }) => (
                  <Box
                    border="1px solid #CBD5E0"
                    borderRadius="md"
                    w={isExpanded ? "100%" : "25%"}
                    transition="height width 0.3s ease">
                    <AccordionButton w={"100%"}>
                      <Box
                        flex="1"
                        textAlign="left"
                        fontSize="1rem !important"
                        color="#1A202C !important"
                      >
                        Local Rental {index + 1}
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel>
                      <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                        <LabelInput
                          placeholder=" Enter Duration (hours)"
                          label="Duration"
                          name="durationHours"
                          type={"number"}
                          value={rental.durationHours || 0}
                          onChange={(e) =>
                            handleLocalRentalChange(
                              index,
                              "durationHours",
                              e.target.value
                            )
                          }
                        />
                        <LabelInput
                          placeholder="Enter Included Km"
                          label="Included Km"
                          name="includedKm"
                          type={"number"}
                          value={rental.includedKm || 0}
                          onChange={(e) =>
                            handleLocalRentalChange(
                              index,
                              "includedKm",
                              e.target.value
                            )
                          }
                        />
                        <LabelInput
                          placeholder="Enter Price"
                          label="Price"
                          name="price"
                          type={"number"}
                          value={rental.price || 0}
                          onChange={(e) =>
                            handleLocalRentalChange(index, "price", e.target.value)
                          }
                        />

                        <LabelInput
                          placeholder="E nter Extra Km Price"
                          label="Extra Km Price"
                          name="extraKmPrice"
                          type={"number"}
                          value={rental.extraKmRate || 0}
                          onChange={(e) =>
                            handleLocalRentalChange(
                              index,
                              "extraKmRate",
                              e.target.value
                            )
                          }
                        />

                        <LabelInput
                          placeholder="Enter Extra Hour Price"
                          label="Extra Hour Price"
                          name="extraHourRate"
                          type={"number"}
                          value={rental.extraHourRate || 0}
                          onChange={(e) =>
                            handleLocalRentalChange(
                              index,
                              "extraHourRate",
                              e.target.value
                            )
                          }
                        />

                        <LabelInput
                          placeholder="Enter Night Allowance Charge"
                          label="Night Allowance Charge"
                          name="nightAllowanceCharge"
                          type={"number"}
                          value={rental.nightAllowanceCharge || 0}
                          onChange={(e) =>
                            handleLocalRentalChange(
                              index,
                              "nightAllowanceCharge",
                              e.target.value
                            )
                          }
                        />
                      </Grid>
                      <Button
                        mt={4}
                        onClick={() => handleRemoveLocalRental(index)}
                        borderRadius={0}
                      >
                        Remove
                      </Button>
                    </AccordionPanel>
                  </Box>)}
              </AccordionItem>
            </Accordion>
          ))}

          <Flex w={"100%"} justifyContent={"flex-end"} py={2}>
            <Button onClick={handleAddLocalRental} borderRadius={5}
              px={10}
              fontWeight={0}
              py={5}>
              Add Local Rental
            </Button>
          </Flex>

          <Grid templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          }} gap={4}>
            {/* premium service field */}
            <GridItem>
              <Flex align="center" gap={2} p={2} mb={2}>
                <Switch
                  colorScheme="orange"
                  onChange={(e) => {
                    setPremium((prevData) => ({
                      ...prevData,
                      isPremium: e.target.checked,
                    }));
                  }}
                  name="premiumService"
                  isChecked={premium?.isPremium || false}
                />
                <Text>Premium Service</Text>
              </Flex>


              {premium && premium?.isPremium && (
                <Grid
                  templateColumns={{ base: "1fr" }}
                  gap={4}
                  mb={6}
                >
                  <GridItem>
                    <LabelInput
                      placeholder="Premium Service Amount"
                      label="Premium Service Amount"
                      name="premiumServiceAmount"
                      value={premium?.premiumSurcharge}
                      onChange={(e) => {
                        setPremium((prevData) => ({
                          ...prevData,
                          premiumSurcharge: e.target.value,
                        }));
                      }}
                      isRequired={premium?.isPremium}
                    />
                  </GridItem>
                  <GridItem>
                    <LabelInput
                      placeholder="Premium Service Addons"
                      label={"Premium Service Addons"}
                      name="premiumServiceAddons"
                      value={
                        premium?.addons?.length > 0 ? premium?.addons?.join(", ") : ""
                      }
                      onChange={(e) => {
                        setPremium((prevData) => ({
                          ...prevData,
                          addons: e.target?.value?.split(","),
                        }));
                      }}
                      isRequired={premium?.isPremium}
                    />
                  </GridItem>
                </Grid>
              )}
            </GridItem>

            {/* surcharge field */}
            <GridItem>
              <Flex align="center" gap={2} p={2} mb={2}>
                <Switch
                  name="isSurchargeApply"
                  colorScheme="orange"
                  onChange={(e) => {
                    setSurcharges((prevData) => ({
                      ...prevData,
                      isSurchargeApply: e.target.checked,
                    }));
                  }}
                  isChecked={surcharges?.isSurchargeApply}
                />
                <Text>Apply Surcharges</Text>
              </Flex>


              {surcharges?.isSurchargeApply && (
                <>
                  <GridItem
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-end"
                  >
                    <LabelInput
                      placeholder="Surcharges"
                      label="Surcharges"
                      name="surCharge"
                      value={surcharges?.surCharge || ""}
                      onChange={(e) =>
                        setSurcharges((prevData) => {
                          return { ...prevData, surCharge: e.target.value };
                        })
                      }
                      isRequired={surcharges?.isSurchargeApply}
                    />
                  </GridItem>
                  <GridItem
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-end"
                  >
                    <LabelInput
                      placeholder="Surcharges Start Date"
                      label="Surcharges Start Date"
                      name="surchargeStartDate"
                      type="date"
                      value={
                        surcharges?.surchargeStartDate
                          ? surcharges?.surchargeStartDate.toString().split("T")[0]
                          : ""
                      }
                      onChange={(e) => {
                        setSurcharges((prevData) => ({
                          ...prevData,
                          surchargeStartDate: e.target.value,
                        }));
                      }}
                      isRequired={surcharges?.isSurchargeApply}
                    />
                    {/* <FormLabel>Surcharges Start Date</FormLabel>
                <Input
                  placeholder="Surcharges Start Date"
                  name="surchargeStartDate"
                  type="date"
                  max={new Date().toISOString().split("T")[0] || ""}
                  value={
                    surcharges?.surchargeStartDate
                      ? surcharges?.surchargeStartDate.toString().split("T")[0]
                      : ""
                  }
                  borderRadius="0"
                  onChange={(e) => {
                    setSurcharges((prevData) => ({
                      ...prevData,
                      surchargeStartDate: e.target.value,
                    }));
                  }}
                  required={surcharges?.isSurchargeApply}
                /> */}
                  </GridItem>
                  <GridItem
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-end"
                  >
                    <LabelInput
                      placeholder="Surcharges End Date"
                      label="Surcharges End Date"
                      name="surchargeEndDate"
                      type="date"
                      min={surcharges?.surchargeStartDate || ""}
                      value={
                        surcharges?.surchargeEndDate
                          ? surcharges?.surchargeEndDate.toString().split("T")[0]
                          : ""
                      }
                      onChange={(e) => {
                        setSurcharges((prevData) => ({
                          ...prevData,
                          surchargeEndDate: e.target.value,
                        }));
                      }}
                      required={surcharges?.isSurchargeApply}
                    />
                    {/* <FormLabel>Surcharges End Date</FormLabel>
                <Input
                  placeholder="Surcharges End Date"
                  name="surchargeEndDate"
                  type="date"
                  min={surcharges?.surchargeStartDate || ""}
                  value={
                    surcharges?.surchargeEndDate
                      ? surcharges?.surchargeEndDate.toString().split("T")[0]
                      : ""
                  }
                  borderRadius="0"
                  onChange={(e) => {
                    setSurcharges((prevData) => ({
                      ...prevData,
                      surchargeEndDate: e.target.value,
                    }));
                  }}
                  required={surcharges?.isSurchargeApply}
                /> */}
                  </GridItem>
                </>
              )}
            </GridItem>

            {/* discount field */}
            <GridItem>
              <Flex align="center" gap={2} p={2} mb={2}>
                <Switch
                  name="isDiscountApply"
                  colorScheme="orange"
                  onChange={(e) => {
                    setDiscount((prevData) => ({
                      ...prevData,
                      isDiscountApply: e.target.checked,
                    }));
                  }}
                  isChecked={discount?.isDiscountApply}
                />
                <Text>Apply Discount</Text>
              </Flex>

              {discount?.isDiscountApply && (
                <>
                  <GridItem
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-end"
                  >
                    <LabelInput
                      placeholder="Discount"
                      label="Discount"
                      name="discount"
                      value={discount?.discount || ""}
                      onChange={(e) => {
                        setDiscount((prevData) => ({
                          ...prevData,
                          discount: e.target.value,
                        }));
                      }}
                      isRequired={discount?.isDiscountApply}
                    />
                  </GridItem>
                  <GridItem
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-end"
                  >
                    <LabelInput
                      placeholder="Discount Start Date"
                      label="Discount Start Date"
                      name="discountStartDate"
                      type="date"
                      max={discount?.discountEndDate || ""}
                      value={
                        discount?.discountStartDate
                          ? discount?.discountStartDate.toString().split("T")[0]
                          : ""
                      }
                      onChange={(e) => {
                        setDiscount((prevData) => ({
                          ...prevData,
                          discountStartDate: e.target.value,
                        }));
                      }}
                      required={discount?.isDiscountApply}
                    />
                    {/* <FormLabel>Discount Start Date</FormLabel>
                <Input
                  placeholder="Discount Start Date"
                  name="discountStartDate"
                  type="date"
                  max={discount?.discountEndDate || ""}
                  value={
                    discount?.discountStartDate
                      ? discount?.discountStartDate.toString().split("T")[0]
                      : ""
                  }
                  borderRadius="0"
                  onChange={(e) => {
                    setDiscount((prevData) => ({
                      ...prevData,
                      discountStartDate: e.target.value,
                    }));
                  }}
                  required={discount?.isDiscountApply}
                /> */}
                  </GridItem>
                  <GridItem
                    display="flex"
                    flexDirection="column"
                    justifyContent="flex-end"
                  >
                    <LabelInput
                      placeholder="Discount End Date"
                      label="Discount End Date"
                      name="discountEndDate"
                      type="date"
                      min={discount?.discountStartDate || ""}
                      value={
                        discount?.discountEndDate
                          ? discount?.discountEndDate.toString().split("T")[0]
                          : ""
                      }
                      onChange={(e) => {
                        setDiscount((prevData) => ({
                          ...prevData,
                          discountEndDate: e.target.value,
                        }));
                      }}
                      required={discount?.isDiscountApply}
                    />
                    {/* <FormLabel>Discount End Date</FormLabel>
                <Input
                  placeholder="Discount End Date"
                  name="discountEndDate"
                  type="date"
                  min={discount?.discountStartDate || ""}
                  value={
                    discount?.discountEndDate
                      ? discount?.discountEndDate.toString().split("T")[0]
                      : ""
                  }
                  borderRadius="0"
                  onChange={(e) => {
                    setDiscount((prevData) => ({
                      ...prevData,
                      discountEndDate: e.target.value,
                    }));
                  }}
                  required={discount?.isDiscountApply}
                /> */}
                  </GridItem>
                </>
              )}
            </GridItem>
          </Grid>
        </Box>

        <Box px={6} py={6} borderRadius={"lg"} bg={"white"} my={"2rem"}>

          {/* Availability and Allocation Section */}
           <Flex justifyContent={"space-between"}  mb={6}>
          <Heading fontSize="lg" mb={1} color={"#1A202C"}>
            Availability And Allocation
          </Heading>
            <Text color={"#90A3BF"} fontSize={"0.875rem"} letterSpacing={0}>Step 3 of 3</Text>
          </Flex>
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}>
            <GridItem py={3}>
              <Select
                variant={"filled"}
                placeholder="Status"
                name="status"
                borderRadius="lg"
                onChange={handleInputChange}
                required
                value={data?.status || ""}
                w={"20%"}
              >
                <option value="underReview">Under Review</option>
                <option value="publish">Publish</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="discontinued">Discontinued</option>
              </Select>
            </GridItem>
            {/* <GridItem>
              <Flex align="center" gap={2} p={2}>
                <Switch
                  colorScheme="orange"
                  onChange={(e) =>
                    setData((prevDate) => {
                      return { ...prevDate, availablity: e.target.checked };
                    })
                  }
                  name="availablity"
                  isChecked={data?.availablity}
                />
                <Text>Availability</Text>
              </Flex>
            </GridItem> */}
          </Grid>
        </Box>
        <Grid templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          // lg: "repeat(4,1fr)",
        }}
          gap={4}
          mb={6}>
          <GridItem>

            {/* {preview ? (
            <Box px={6} py={6} borderRadius={"lg"} bg={"white"} my={"2rem"}>
                <Box
                  position="relative"
                  w="260px"
                  h="120px"
                  bg="orange.100"
                  mb={6}
                  borderRadius="md"
                > */}
            {/* Preview Image */}
            {/* <Image
                    src={preview || ""}
                    alt="Preview"
                    w="100%"
                    h="100%"
                    objectFit="cover"
                    borderRadius="md"
                  />
                  <IconButton
                    icon={<IoIosCloseCircle />}
                    size="sm"
                    position="absolute"
                    top="4px"
                    right="4px"
                    aria-label="Change Image"
                    onClick={handleRemovePreview}
                    bg="white"
                    color="black"
                    borderRadius="md"
                    _hover={{ bg: "gray.100" }}
                  />
                </Box>
                </Box>
              ) : (
                <Flex
                  as="label"
                  align="center"
                  justify="center"
                  w="260px"
                  h="120px"
                  border="2px solid orange"
                  bg="orange.100"
                  color="orange.500"
                  mb={6}
                  cursor="pointer"
                  borderRadius="md"
                >
                  <VStack>
                    <FaRegImage />
                    <Text fontSize="sm">Upload Car Image</Text>
                  </VStack>
                  <Input
                    type="file"
                    accept="image/*"
                    display="none"
                    name="carImage"
                    onChange={handleFileChange}
                    />
                    </Flex>
                
              )} */}
            <InputAndDragAndDrop
              title="Upload Car Image"
              name="carImage"
              url={data?.images?.length ? data.images : ""}
            />
            {/* </Box> */}
          </GridItem>
          <GridItem >
            {/* Save and Cancel Buttons */}
            <Flex h={"100%"} justifyContent="flex-end" alignItems={"flex-end"} gap={4}>
              <Button
                variant="outline"
                borderColor="#396AFF"
                borderWidth={2}
                color="#396AFF"
                size={"sm"}
                bg="white"
                _hover={{
                  border:"none",
                  bg: "grey",
                  color: "black"
                }}
                borderRadius={5}
                px={10}
                fontWeight={600}
                py={5}
                w={"20%"}
              >
                Cancel
              </Button>

              <Button type="submit" colorScheme="blue" borderColor="#396AFF"
                borderWidth={2} size={"sm"} borderRadius={5}
                px={10}
                fontWeight={600}
                w={"20%"}
                py={5}
                >
                Save
              </Button>
            </Flex>
          </GridItem>
        </Grid>
      </form>
    </Box>
  );
};

export default Form;
