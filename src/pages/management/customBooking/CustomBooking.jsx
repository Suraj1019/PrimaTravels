import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  Input,
} from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import LabelInput from "../../../components/Input";
import MultiSelect from "../../../components/MultiSelect";
import { Link } from "react-router-dom";

const CustomBooking = () => {
  const fuelTypes = ["Electric", "Diesel", "Petrol", "CNG"];

  return (
    <Box px={6} py={8}>
      {/* Breadcrumb */}
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/management", title: "Management" },
          {
            link: "/management/custom-booking",
            title: "Custom Booking",
            on: true,
          },
        ]}
      />

      {/* Container */}
      <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={3} color={"#1A202C"}>
          Create Custom Booking
        </Heading>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            {/* <Input placeholder="Segment Name" borderRadius="0" /> */}
            <LabelInput
              placeholder="Segment Name"
              label="Segment Name"
              name="segmentName"
              // value={values?.year}
              // onChange={handleChange}
              // onBlur={handleBlur}
              // isRequired
              // type="number"
            />
          </GridItem>
          <GridItem colSpan={2}>
             <LabelInput
              placeholder="Description"
              label="Description"
              name="Description"
            />
            {/* <Input placeholder="Description" borderRadius="0" /> */}
          </GridItem>
          <GridItem></GridItem>
          <GridItem>
            <LabelInput
              placeholder="Vehicle Types"
              label="Vehicle Types"
              name="vehicleTypes"
            />
            {/* <Input placeholder="Vehicle Types" borderRadius="0" /> */}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Passenger Capacity"
              label="Passenger Capacity"
              name="passengerCapacity"
            />
            {/* <Input placeholder="Passenger Capacity" borderRadius="0" /> */}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Luggage Capacity"
              label="Luggage Capacity"
              name="luggageCapacity"
            />
            {/* <Input placeholder="Luggage Capacity" borderRadius="0" /> */}
          </GridItem>
          {/* <GridItem>
           
            <Input placeholder="Amenities" borderRadius="0" />
          </GridItem> */}
          <GridItem>
            <MultiSelect
                // value={data?.fuelTypes || []}
                name={"fuelTypes"}
                listvalue={fuelTypes}
                // onChangeHandler={handleInputChange}
              />
            {/* <Input placeholder="Fuel Type" borderRadius="0" /> */}
          </GridItem>
          {/* <GridItem>
            <Input placeholder="Country" borderRadius="0" />
          </GridItem>
          <GridItem colSpan={2}>
            <Input placeholder="Comments" borderRadius="0" />
          </GridItem> */}
        </Grid>

      </Box>

       <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={3} color={"#1A202C"}>
          Package Type
        </Heading>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
          gap={5}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Rate"
              label="Rate (₹/Km)"
              name="RatePerKm"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Driver Allowance"
              label="Driver Allowance (₹/Day)"
              name="DriverAllowancePerDay"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter State Taxes"
              label="State Taxes"
              name="stateTaxes"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Tolls"
              label="Tolls (₹)"
              name="tolls"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Parking"
              label="Parking"
              name="parking"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Night Charges"
              label="Night Charges"
              name="nightCharges"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Addon Charges (₹)"
              label="Addon Charges"
              name="addonCharges"
            />
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Comments"
              label="Comments"
              name="comments"
            />
          </GridItem>

        </Grid>
        {/* Save and Cancel Buttons */}
        <Flex h={"100%"} justifyContent="flex-end" alignItems={"flex-end"} gap={4}>
          <Link to="/management">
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
                px={30}
                fontWeight={600}
                py={5}
                // w={"10%"}
              >
                Cancel
              </Button>
</Link>
              <Button type="submit" colorScheme="blue" borderColor="#396AFF"
                borderWidth={2} size={"sm"} borderRadius={5}
                px={10}
                fontWeight={600}
                w={"10%"}
                py={5}
                >
                Save
              </Button>
            </Flex>
        </Box>
    </Box>
  );
};

export default CustomBooking;
