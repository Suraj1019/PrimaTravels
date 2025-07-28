/* eslint-disable react/prop-types */
import {
  Box,
  Button,
  Grid,
  GridItem,
  Heading,
  Select,
  useToast,
  Card,
  CardBody,
  VStack,
  IconButton,
  Text,
  Flex,
  FormLabel,
  Checkbox,
  Stack,
  CheckboxGroup,
  FormControl,
  SimpleGrid,
  Radio,
  RadioGroup,
} from "@chakra-ui/react";
import { useEffect, useLayoutEffect, useState } from "react";
// import FloatingLabelInput from "../../../components/FloatInput";
// import ImageInputAndPreview from "../../../components/ImageInputAndPreview";
import { fetchAllVehiclesList } from "../../../actions/management.action";
import { getDriversList } from "../../../actions/inventory/driver.action";
import { getVendorsList } from "../../../actions/inventory/vendor.action";
import InputWithDropdown from "../../../components/InputWithDropdown";
import { FaRegCopy } from "react-icons/fa";
import { useFormik } from "formik";
import fleetValidationSchema from "./Validation";
import LabelInput from "../../../components/Input";
import InputAndDragAndDrop from "../../../components/InputWithDragAndDrop";
import { Link } from "react-router-dom";

const Form = ({ data, setData, handleSubmit, formRef }) => {
  const toast = useToast();
  const [vehicleSegmentOptions, setVehicleSegmentOptions] = useState([]);
  const [ownerDetails, setOwnerDetails] = useState(data?.ownerDetails);
  const initialFormData = {
    // Vehicle Information
    vehicleType: data?.vehicleType || "",
    model: data?.model || "",
    manufacturer: data?.manufacturer || "",
    year: data?.year || "",
    regEndDate: data?.regEndDate || "",
    vehicleColor: data?.vehicleColor || "",
    seatingCapacity: data?.seatingCapacity || 0,
    fuelType: data?.fuelType || "",
    gpsTracking: data?.gpsTracking || false,
    vehicleLocationCity: data?.vehicleLocationCity || "",
    vehicleLocationState: data?.vehicleLocationState || "",

    // Vehicle Documents
    registrationNumber: data?.registrationNumber || "",
    registrationFront: data?.registrationFront || "",
    registrationBack: data?.registrationBack || "",
    insuranceProvider: data?.insuranceProvider || "",
    policyNumber: data?.policyNumber || "",
    insuranceExpiryDate: data?.insuranceExpiryDate || "",
    insuranceImage: data?.insuranceImage || "",
    fitnessEndDate: data?.fitnessEndDate || "",
    fitnessCertificate: data?.fitnessCertificate || "",
    pucEndDate: data?.pucEndDate || "",
    pucCertificate: data?.pucCertificate || "",
    permitEndDate: data?.permitEndDate || "",
    permitCertificate: data?.permitCertificate || "",
    taxPaidTillDate: data?.taxPaidTillDate || "",
    taxDocument: data?.taxDocument || "",
    vehicleImage: data?.vehicleImage || "",

    // Ownership Details
    ownerType: data?.ownerType || "vendor",
    ownerId: data?.ownerId || "",

    // Service Details
    lastServiceDate: data?.lastServiceDate || "",
    serviceMileage: data?.serviceMileage || "",
    nextServiceMileage: data?.nextServiceMileage || "10000",
    serviceType: data?.serviceType || "",
    serviceFrom: data?.serviceFrom || "",
    partsRequired: data?.partsRequired || "",
    materialRequired: data?.materialRequired || "",
    serviceComments: data?.serviceComments || "",

    // Status
    operationalStatus: data?.operationalStatus || "",
    administrativeStatus: data?.administrativeStatus || "",
    vehicleNumber: data?.vehicleNumber || ""
  };

  const { values, errors, handleBlur, handleChange,setFieldValue } = useFormik({
    initialValues: data || initialFormData,
    validationSchema: fleetValidationSchema,
    enableReinitialize: true,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "User Id Copied",
      status: "success",
    });
  };

  const findOwnerDetails = async (query) => {
    try {
      if (data?.ownerType == "vendor") {
        let { data } = await getVendorsList(1, 10, query);
        let finalData = data.map((vendor) => {
          return {
            id: vendor._id,
            name: vendor.vendorName,
            email: vendor.contactDetails.email,
          };
        });
        return finalData;
      } else {
        let { data } = await getDriversList(1, 10, query);
        let finalData = data.map((driver) => {
          return {
            id: driver._id,
            name: driver.name,
            email: driver.contactDetails.email,
          };
        });
        return finalData;
      }
    } catch (error) {
      console.log(error);
      return null;
    }
  };

  useEffect(() => {
    fetchAllVehiclesList()
      .then((res) => {
        setVehicleSegmentOptions(res.data);
      })
      .catch((error) => {
        console.log(error);
        toast({
          title: "Error",
          description: "Unable to fetch Vehicle Segment",
          status: "error",
        });
      });
  }, []);

  useLayoutEffect(() => {
    if (data?.ownerDetails) {
      setOwnerDetails(data?.ownerDetails);
    } else {
      setOwnerDetails(null);
    }
  }, [data?.ownerDetails]);

  return (
    <Box>
      <form ref={formRef} onSubmit={handleSubmit}>
        {/* Vehicle Information */}
        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
          <Heading fontSize="lg" mb={1} color={"#1A202C"}>
            Vehicle Segement Information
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
            {/* Vehicle Type */}
            <GridItem>
              <FormLabel fontSize="sm" htmlFor="vehicleType">Select Vehicle Type</FormLabel>
              <Select
                name="vehicleType"
                value={values.vehicleType}
                onChange={handleChange}
                placeholder="Select Vehicle Type"
                onBlur={handleBlur}
                isRequired
                 _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                w={"100%"}
                h={"56px"}
              >
                {vehicleSegmentOptions?.map((option) => (
                  <option key={option._id} value={option._id}>
                    {option.segmentName}
                  </option>
                ))}
              </Select>
              {errors.vehicleType && (
                <Text color="red.500" fontSize="xs">
                  {errors.vehicleType}
                </Text>
              )}
            </GridItem>
            {/* Model */}
            <GridItem>
              <LabelInput
                name="model"
                value={values.model}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter Model"
                label="Model"
                isRequired
              />
              {errors.model && (
                <Text color="red.500" fontSize="xs">
                  {errors.model}
                </Text>
              )}
            </GridItem>
            {/* Manufacturer */}
            <GridItem>
              <LabelInput
                placeholder="Enter Name of Manufacturer"
                label="Manufacturer"
                name="manufacturer"
                value={values?.manufacturer}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
              />
              {errors.manufacturer && (
                <Text color="red.500" fontSize="xs">
                  {errors.manufacturer}
                </Text>
              )}
            </GridItem>
            {/* Year */}
            <GridItem>
              <LabelInput
                placeholder="Enter Year"
                label="Year"
                name="year"
                value={values?.year}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                type="number"
              />
              {errors.year && (
                <Text color="red.500" fontSize="xs">
                  {errors.year}
                </Text>
              )}
            </GridItem>
            {/* Registration End Date */}
            <GridItem>
              <LabelInput
                placeholder="Registration End Date"
                label="Registration End Date"
                name="regEndDate"
                value={values?.regEndDate}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                type="date"
              />
              {errors.regEndDate && (
                <Text color="red.500" fontSize="xs">
                  {errors.regEndDate}
                </Text>
              )}
            </GridItem>
            {/* Vehicle Color */}
            <GridItem>
              <LabelInput
                placeholder="Color"
                label="Vehicle Color"
                name="vehicleColor"
                value={values?.vehicleColor}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
              />
              {errors.vehicleColor && (
                <Text color="red.500" fontSize="xs">
                  {errors.vehicleColor}
                </Text>
              )}
            </GridItem>
            {/* Seating Capacity */}
            <GridItem>
              <LabelInput
                placeholder="Enter Seating Capacity"
                label="Seating Capacity"
                name="seatingCapacity"
                value={values?.seatingCapacity}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                type="number"
              />
              {errors.seatingCapacity && (
                <Text color="red.500" fontSize="xs">
                  {errors.seatingCapacity}
                </Text>
              )}
            </GridItem>
            {/* Fuel Type */}
            <GridItem>
         <FormControl isRequired>
  <FormLabel fontSize="1rem" color={"#1A202C"}>Fuel Type</FormLabel>
  <RadioGroup
    name="fuelType"
    value={values.fuelType}
    onChange={(value) => setFieldValue("fuelType", value)}
  >
    <SimpleGrid columns={2} spacing={2}>
      {["electric", "petrol", "diesel", "cng"].map((type) => (
        <Radio
          key={type}
          value={type}
          sx={{
            ".chakra-radio__control": {
              borderRadius: "4px", // Square shape like checkbox
              width: "20px",
              height: "20px",
              borderColor: "#CBD5E0",
            },
            ".chakra-radio__control[data-checked]": {
              backgroundColor: "#3182CE", // Blue fill when selected
              borderColor: "#3182CE",
            },
          }}
        >
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </Radio>
      ))}
    </SimpleGrid>
  </RadioGroup>
  {errors.fuelType && (
    <Text color="red.500" fontSize="xs">
      {errors.fuelType}
    </Text>
  )}
</FormControl>


            </GridItem>
            {/* <GridItem>
              <Select
                name="fuelType"
                value={values.fuelType}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Select Fuel Type"
                borderRadius={0}
                isRequired
              >
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="electric">Electric</option>
              </Select>
              {errors.fuelType && (
                <Text color="red.500" fontSize="xs">
                  {errors.fuelType}
                </Text>
              )}
            </GridItem> */}
          </Grid>

          {/* Vehicle Docs */}
          {/* <Heading fontSize="md" mb={4}>
            Vehicle Documents
          </Heading> */}
          {/* <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={4}
            mb={6}
          > */}
          {/* Registration Number */}
          {/* <GridItem>
              <LabelInput
                placeholder="Enter RC Number"
                label="Registration Number"
                name="registrationNumber"
                value={values?.registrationNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                pattern="[A-Za-z0-9]+"
              />
              {errors.registrationNumber && (
                <Text color="red.500" fontSize="xs">
                  {errors.registrationNumber}
                </Text>
              )}
            </GridItem>
            <GridItem>
              <ImageInputAndPreview
                title="Upload Registration Front"
                name="registrationFront"
                url={data?.registrationFront}
              />
            </GridItem>
            <GridItem>
              <ImageInputAndPreview
                title="Upload Registration Back"
                name="registrationBack"
                url={data?.registrationBack}
              />
            </GridItem>
          </Grid> */}
          <Grid templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(4,1fr)"
          }} gap={4} mb={6}>
            {/* Full-width Row: Registration Number */}
            <GridItem colSpan={1}>
              <LabelInput
                placeholder="Enter RC Number"
                label="Registration Number"
                name="registrationNumber"
                value={values?.registrationNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                pattern="[A-Za-z0-9]+"
              />
              {errors.registrationNumber && (
                <Text color="red.500" fontSize="xs">
                  {errors.registrationNumber}
                </Text>
              )}
            </GridItem>
            <GridItem colSpan={3} />

            {/* Two Columns for Image Uploads */}
            {/* <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}> */}
            <GridItem colSpan={{ base: 4, md: 2 }}>
              {/* <Flex flexDirection={"column"} justifyContent={"flex-start"} shadow={"2xl"} p={4} borderRadius={"lg"}>
                <Heading fontSize="md" mb={2} color={"#1A202C"}>
                  Upload Registration Front
                </Heading>
                <Text color={"#6D6D6D"} fontSize={"sm"}>
                  Add your documents here, and you can upload up to 5 files max
                </Text> */}
              <InputAndDragAndDrop
                title="Upload Registration Front"
                name="registrationFront"
                url={data?.registrationFront}
              />
              {/* <Text color={"#6D6D6D"} fontSize={"sm"}>
                  Only support .jpg, .png and .svg and zip files
                </Text>
              </Flex> */}
            </GridItem>
            <GridItem colSpan={{ base: 4, md: 2 }}>
              <InputAndDragAndDrop
                title="Upload Registration Back"
                name="registrationBack"
                url={data?.registrationBack}
              />
            </GridItem>
            {/* </Grid> */}
          </Grid>

        </Box>


        {/* Insurance Details */}
        <Box px={6} py={8} borderRadius={"lg"} bg={"white"}>

          <Grid gap={4}>
            <GridItem colSpan={2}>
              {/* <Heading fontSize="xs">Insurance Details</Heading> */}
              <Heading fontSize="lg" mb={1} color={"#1A202C"}>
                Insurance Details
              </Heading>
              <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
                <Text color={"#90A3BF"}>Please Basic Info</Text>
                <Text color={"#90A3BF"}>Step 2 of 3</Text>
              </Flex>
              <Grid templateColumns="repeat(2, 1fr)" gap={4} mt={2}>
                <GridItem>
                  <LabelInput
                    placeholder="Hatchback, Sedan...."
                    label="Insurance Provider"
                    name="insuranceProvider"
                    value={values?.insuranceProvider}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    isRequired
                  />
                </GridItem>
                <GridItem>
                  <LabelInput
                    placeholder="Enter Policy Number"
                    label="Policy Number"
                    name="policyNumber"
                    value={values?.policyNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    isRequired
                  />
                </GridItem>
                <GridItem>
                  <LabelInput
                    placeholder="Insurance Expiry Date"
                    label="Insurance Expiry Date"
                    name="insuranceExpiryDate"
                    value={values?.insuranceExpiryDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="date"
                    isRequired
                  />
                </GridItem>
                <GridItem>
                  <LabelInput
                    placeholder="Fitness End Date"
                    label="Fitness End Date"
                    name="fitnessEndDate"
                    value={values?.fitnessEndDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="date"
                    isRequired
                  />
                </GridItem>
              </Grid>
            </GridItem>
            {/* Fitness End Date */}
            <GridItem>
              <InputAndDragAndDrop
                title="Upload Insurance Certificate"
                name="insuranceImage"
                url={data?.insuranceImage}
              />
            </GridItem>
            <GridItem>
              <InputAndDragAndDrop
                title="Upload Fitness Certificate"
                name="fitnessCertificate"
                url={data?.fitnessCertificate}
              />
            </GridItem>
            {/* PUC End Date */}
            <GridItem>
              <LabelInput
                placeholder="PUC End Date"
                label="PUC End Date"
                name="pucEndDate"
                value={values?.pucEndDate || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                type="date"
                isRequired
              />
              {errors.pucEndDate && (
                <Text color="red.500" fontSize="xs">
                  {errors.pucEndDate}
                </Text>
              )}
            </GridItem>
            {/* Permit End Date */}
            <GridItem>
              <LabelInput
                placeholder="Permit End Date"
                label="Permit End Date"
                name="permitEndDate"
                value={values?.permitEndDate || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                type="date"
                isRequired
              />
              {errors.permitEndDate && (
                <Text color="red.500" fontSize="xs">
                  {errors.permitEndDate}
                </Text>
              )}
            </GridItem>
            <GridItem>
              <InputAndDragAndDrop
                title="Upload PUC Certificate"
                name="pucCertificate"
                url={data?.pucCertificate}
              />
            </GridItem>
            <GridItem>
              <InputAndDragAndDrop
                title="Upload Permit Certificate"
                name="permitCertificate"
                url={data?.permitCertificate}
              />
            </GridItem>
            {/* Tax Paid Till Date */}
            <GridItem>
              <LabelInput
                placeholder="Tax Paid Till Date"
                label="Tax Paid Till Date"
                name="taxPaidTillDate"
                value={values?.taxPaidTillDate}
                onChange={handleChange}
                onBlur={handleBlur}
                type="date"
                isRequired
              />
              {errors.taxPaidTillDate && (
                <Text color="red.500" fontSize="xs">
                  {errors.taxPaidTillDate}
                </Text>
              )}
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder="Vehicle Number"
                label="Vehicle Number"
                name="vehicleNumber"
                value={values?.vehicleNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
              />
              {errors.vehicleNumber && (
                <Text color="red.500" fontSize="xs">
                  {errors.vehicleNumber}
                </Text>
              )}
            </GridItem>
            <GridItem>
              <InputAndDragAndDrop
                title="Upload Tax Document"
                name="taxDocument"
                url={data?.taxDocument}
              />
            </GridItem>
            <GridItem>
              <InputAndDragAndDrop
                title="Upload Vehicle Image"
                name="vehicleImage"
                url={data?.vehicleImage}
              />
            </GridItem>

          </Grid>
        </Box>

        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
          <Heading fontSize="lg" mb={1} color={"#1A202C"}>
            Vehicle Segement Information
          </Heading>
          <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 3 of 3</Text>
          </Flex>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <Select
                placeholder="Select Owner Type"
                _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
                name="ownerType"
                defaultValue={"vendor"}
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                w={"100%"}
                h={"56px"}
              >
                <option value="driver">Driver</option>
                <option value="vendor">Vendor</option>
              </Select>
            </GridItem>
            <GridItem>
              <InputWithDropdown
                placeholder={"Search Owner(Name,Email,Number)"}
                fetchFunction={findOwnerDetails}
                setSelected={handleInputChange}
                setDetails={setOwnerDetails}
                name={"ownerId"}
              />
            </GridItem>
            <GridItem colSpan={2}>
              {ownerDetails && (
                <Card mt={4} p={4} borderRadius="md" boxShadow="md" bg="gray.50">
                  <CardBody>
                    <VStack align="start" spacing={2}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Text fontWeight="bold">
                          Owner ID: {ownerDetails?.id}
                        </Text>
                        <IconButton
                          aria-label="Copy ID"
                          icon={<FaRegCopy />}
                          size="xs"
                          onClick={() => handleCopy(ownerDetails?.id)}
                        />
                      </Box>
                      <Text>Name: {ownerDetails?.name}</Text>
                      <Text>Email: {ownerDetails?.email}</Text>
                    </VStack>
                  </CardBody>
                </Card>
              )}
            </GridItem>
          </Grid>

          <Heading fontSize="md" mb={4}>
            Status
          </Heading>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <Select
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                name="operationalStatus"
                value={values?.operationalStatus}
                _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                w={"100%"}
                h={"56px"}
              >
                {[
                  { placeholder: "Select Operational Status" },
                  { placeholder: "Available", value: 0 },
                  { placeholder: "On Duty", value: 1 },
                  {
                    placeholder: "Under Maintenance",
                    value: 2,
                  },
                  {
                    placeholder: "Out Of Service",
                    value: 3,
                  },
                ].map((item, index) => (
                  <option key={index} value={item.value}>
                    {item.placeholder}
                  </option>
                ))}
              </Select>
              {errors.operationalStatus && (
                <Text color="red.500" fontSize="xs">
                  {errors.operationalStatus}
                </Text>
              )}
            </GridItem>
            <GridItem>
              <Select
                onChange={handleChange}
                onBlur={handleBlur}
                isRequired
                name="administrativeStatus"
                value={values?.administrativeStatus}
                _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                w={"100%"}
                h={"56px"}
              >
                {[
                  { placeholder: "Select Administrative Status" },
                  { placeholder: "In Review", value: 0 },
                  { placeholder: "Active", value: 1 },
                  { placeholder: "Inactive", value: 2 },
                  { placeholder: "Blacklisted", value: 3 },
                ].map((item, index) => (
                  <option key={index} value={item.value}>
                    {item.placeholder}
                  </option>
                ))}
              </Select>
              {errors.administrativeStatus && (
                <Text color="red.500" fontSize="xs">
                  {errors.administrativeStatus}
                </Text>
              )}
            </GridItem>
          </Grid>
          {/* Submit Button */}
          <Flex justifyContent={"flex-end"} gap={4}>
            <Link to="/inventory/fleet">
              <Button type="reset" color={"#396AFF"} variant={"outline"} borderRadius={"md"} border={"2px solid #396AFF"} px={10}>
                <Text color={"#396AFF"}>Cancel</Text>
              </Button>
            </Link>
            <Button type="submit" color={"#396AFF"} borderRadius={"md"} px={10}>
              <Text color={"#FFFFFF"}>Submit</Text>
            </Button>
          </Flex>
        </Box>
      </form>
    </Box>
  );
};

export default Form;
