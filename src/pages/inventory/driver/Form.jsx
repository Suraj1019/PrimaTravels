/* eslint-disable react/prop-types */
import {
  Box,
  Button,
  Grid,
  GridItem,
  Heading,
  useToast,
  Select,
  Checkbox,
  Text,
  FormLabel,
  Flex,
} from "@chakra-ui/react";
import { useEffect } from "react";
// import FloatingLabelInput from "../../../components/FloatInput";
import states from "../../../constants/states.json";
import { fetchAllVehiclesList } from "../../../actions/management.action";
import ImageInputAndPreview from "../../../components/ImageInputAndPreview";
import { useFormik } from "formik";
import driverValidationSchema from "./validation";
import LabelInput from "../../../components/Input";
import InputAndDragAndDrop from "../../../components/InputWithDragAndDrop";
import { Link } from "react-router-dom";

const Form = ({ data, setData, handleSubmit, formRef }) => {
  const toast = useToast();
  const initValues = {
    // Driver Information
    name: data?.name || "",
    dob: data?.dob || "",

    // Contact Details
    email: data?.email || "",
    mobileNumber: data?.mobileNumber || "",
    whatsappNumber: data?.whatsappNumber || "",
    address: data?.address || "",
    city: data?.city || "",
    state: data?.state || "",
    pincode: data?.pincode || "",

    // Emergency Contact
    emergencyContactName: data?.emergencyContactName || "",
    emergencyContactNumber: data?.emergencyContactNumber || "",
    emergencyContactRelationship: data?.emergencyContactRelationship || "",

    // Bank Details
    accountHolderName: data?.accountHolderName || "",
    accountNumber: data?.accountNumber || "",
    ifscCode: data?.ifscCode || "",
    bankName: data?.bankName || "",

    // License & Docs
    drivingLicenseNumber: data?.drivingLicenseNumber || "",
    drivingLicenseExpiryDate: data?.drivingLicenseExpiryDate || "",
    drivingLicenseType: data?.drivingLicenseType || "",
    aadhaarCardNumber: data?.aadhaarCardNumber || "",
    panCardNumber: data?.panCardNumber || "",
    licenseHillEndorsement: data?.licenseHillEndorsement || false,
    isVerified: data?.isVerified || false,

    // Additional Details
    driverExperience: data?.driverExperience || "",
    languagesKnown: data?.languagesKnown || "",
    education: data?.education || "",

    // Images (optional, default to empty string or file path)
    drivingLicenseFront: data?.drivingLicenseFront || "",
    drivingLicenseBack: data?.drivingLicenseBack || "",
    aadhaarCardFront: data?.aadhaarCardFront || "",
    aadhaarCardBack: data?.aadhaarCardBack || "",
    panCardFront: data?.panCardFront || "",
    panCardBack: data?.panCardBack || "",
  };

  const { values, errors, handleBlur, handleChange } = useFormik({
    initialValues: data || initValues,
    validationSchema: driverValidationSchema,
    enableReinitialize: true,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log(data);
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    fetchAllVehiclesList()
      .then((res) => {
        console.log(res, data);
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

  return (
    <Box>
      <form ref={formRef} onSubmit={handleSubmit}>
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={1} color={"#1A202C"}>
          Driver Information
        </Heading>
         <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 1 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Driver Name"
              label={"Driver Name"}
              name="name"
              isRequired
              value={values?.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.name && (
              <Text color="red.500" fontSize="xs">
                {errors.name}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Date of Birth"
              label={"Date of Birth"}
              name="dob"
              type="date"
              isRequired
              value={values?.dob}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.dob && (
              <Text color="red.500" fontSize="xs">
                {errors.dob}
              </Text>
            )}
          </GridItem>
        </Grid>
            </Box>
        {/* contact details */}
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={1} color={"#1A202C"}>
          Contact Details
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 2 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Email"
              label={"Email"}
              name="email"
              isRequired
              type={"email"}
              value={values?.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && (
              <Text color="red.500" fontSize="xs">
                {errors.email}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Mobile Number"
              label={"Mobile Number"}
              name="mobileNumber"
              isRequired
              value={values?.mobileNumber}
              type={"number"}
              pattern={"^d{10}$"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.mobileNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.mobileNumber}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter WhatsApp Number"
              label="WhatsApp Number"
              name="whatsappNumber"
              isRequired
              value={values?.whatsappNumber}
              type={"number"}
              pattern={"^d{10}$"}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.whatsappNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.whatsappNumber}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Address"
              label="Address"
              name="address"
              isRequired
              value={values?.address}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.address && (
              <Text color="red.500" fontSize="xs">
                {errors.address}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter City"
              label="City"
              name="city"
              isRequired
              value={values?.city}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.city && (
              <Text color="red.500" fontSize="xs">
                {errors.city}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"state"}>State</FormLabel>

            <Select
              placeholder="Select State"
              name="state"
              isRequired
              value={values?.state}
              onChange={handleChange}
              onBlur={handleBlur}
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
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </Select>
            {errors.state && (
              <Text color="red.500" fontSize="xs">
                {errors.state}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Pincode"
              label="Pincode"
              name="pincode"
              isRequired
              value={values?.pincode}
              onChange={handleChange}
              onBlur={handleBlur}
              type={"number"}
            />
            {errors.pincode && (
              <Text color="red.500" fontSize="xs">
                {errors.pincode}
              </Text>
            )}
          </GridItem>
        </Grid>
        </Box>
        
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="md" mb={1}>
          Emergency Contact Details
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 3 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Emergency Contact Name"
              label="Emergency Contact Name"
              name="emergencyContactName"
              isRequired
              value={values?.emergencyContactName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.emergencyContactName && (
              <Text color="red.500" fontSize="xs">
                {errors.emergencyContactName}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Emergency Contact Number"
              label="Emergency Contact Number"
              name="emergencyContactNumber"
              isRequired
              value={values?.emergencyContactNumber}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.emergencyContactNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.emergencyContactNumber}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Emergency Contact Relationship"
              label="Emergency Contact Relationship"
              name="emergencyContactRelationship"
              isRequired
              value={values?.emergencyContactRelationship}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.emergencyContactRelationship && (
              <Text color="red.500" fontSize="xs">
                {errors.emergencyContactRelationship}
              </Text>
            )}
          </GridItem>
        </Grid>
        </Box>

        {/* Bank Details */}
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="md" mb={1}>
          Bank Details
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 4 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Account Holder Name"
              label="Account Holder Name"
              name="accountHolderName"
              isRequired
              value={values?.accountHolderName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.accountHolderName && (
              <Text color="red.500" fontSize="xs">
                {errors.accountHolderName}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Account Number"
              label="Account Number"
              name="accountNumber"
              isRequired
              value={values?.accountNumber}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.accountNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.accountNumber}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter IFSC Code"
              label="IFSC Code"
              name="ifscCode"
              isRequired
              value={values?.ifscCode}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.ifscCode && (
              <Text color="red.500" fontSize="xs">
                {errors.ifscCode}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Bank Name"
              label="Bank Name"
              name="bankName"
              isRequired
              value={values?.bankName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.bankName && (
              <Text color="red.500" fontSize="xs">
                {errors.bankName}
              </Text>
            )}
          </GridItem>
        </Grid>
        </Box>

         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="md" mb={1}>
          License & Documentation
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 5 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Driving License Number"
              label="Driving License Number"
              name="drivingLicenseNumber"
              isRequired
              value={values?.drivingLicenseNumber}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.drivingLicenseNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.drivingLicenseNumber}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter License Expiry Date"
              label="License Expiry Date"
              name="drivingLicenseExpiryDate"
              type="date"
              isRequired
              value={values?.drivingLicenseExpiryDate}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.drivingLicenseExpiryDate && (
              <Text color="red.500" fontSize="xs">
                {errors.drivingLicenseExpiryDate}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"drivingLicenseType"}>Driving License Type</FormLabel>
            <Select
              placeholder="License Type"
              name="drivingLicenseType"
              isRequired
              value={values?.drivingLicenseType}
              onChange={handleChange}
              onBlur={handleBlur}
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
              <option value="LMV">LMV</option>
              <option value="HMV">HMV</option>
            </Select>
          </GridItem>
          {/* aadharCardNumber and panCardnumber */}
          <GridItem>
            <LabelInput
              placeholder="Enter Aadhaar Card Number"
              label="Aadhaar Card Number"
              name="aadhaarCardNumber"
              isRequired
              value={values?.aadhaarCardNumber}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.aadhaarCardNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.aadhaarCardNumber}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter PAN Card Number"
              label="PAN Card Number"
              name="panCardNumber"
              isRequired
              value={values?.panCardNumber}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.panCardNumber && (
              <Text color="red.500" fontSize="xs">
                {errors.panCardNumber}
              </Text>
            )}
          </GridItem>
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}>

          <GridItem>
            <Checkbox
              name="licenseHillEndorsement"
              isChecked={values?.licenseHillEndorsement}
              w={"100%"}
              h={"100%"}
              onChange={(e) =>
                handleInputChange({
                  target: {
                    name: "licenseHillEndorsement",
                    value: e.target.checked ? true : false,
                  },
                })
              }
              >
              Hill Endorsement
            </Checkbox>
          </GridItem>
          <GridItem>
            <Checkbox
              name="isVerified"
              isChecked={values?.isVerified}
              w={"100%"}
              h={"100%"}
              onChange={(e) =>
                handleInputChange({
                  target: {
                    name: "isVerified",
                    value: e.target.checked ? true : false,
                  },
                })
              }
              >
              Verified Driver
            </Checkbox>
          </GridItem>
          </Grid>
        </Grid>
        </Box>

        {/* aditional details like Driver experience,languages ,education  */}
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="md" mb={1}>
          Additional Details
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 6 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <LabelInput
              placeholder="Enter Driver Experience (in years)"
              label="Driver Experience (in years)"
              name="driverExperience"
              isRequired={true}
              value={values?.driverExperience}
              onChange={handleChange}
              onBlur={handleBlur}
              type={"number"}
            />
            {errors.driverExperience && (
              <Text color="red.500" fontSize="xs">
                {errors.driverExperience}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Languages Known (Hindi,English)"
              label="Languages Known (Hindi,English)"
              name="languagesKnown"
              isRequired={true}
              value={values?.languagesKnown}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.languagesKnown && (
              <Text color="red.500" fontSize="xs">
                {errors.languagesKnown}
              </Text>
            )}
          </GridItem>
          <GridItem>
            <LabelInput
              placeholder="Enter Education Details"
              label="Education(Highest Qualification)"
              name="education"
              isRequired={true}
              value={values?.education}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.education && (
              <Text color="red.500" fontSize="xs">
                {errors.education}
              </Text>
            )}
          </GridItem>
        </Grid>
        </Box>
        {/* Image Upload Fields */}
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={1} color={"#1A202C"}>
          Upload Driving License
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 7 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <InputAndDragAndDrop
              title="Driving License Front"
              name="drivingLicenseFront"
              url={values?.drivingLicenseFront}
            />
          </GridItem>
          <GridItem>
            <InputAndDragAndDrop
              title="Driving License Back"
              name="drivingLicenseBack"
              url={values?.drivingLicenseBack}
            />
          </GridItem>
        </Grid>
        </Box>
        {/* Image Upload Fields */}
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={1} color={"#1A202C"}>
          Upload Aadhaar Card
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 8 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <InputAndDragAndDrop
              title="Aadhaar Card Front"
              name="aadhaarCardFront"
              url={values?.aadhaarCardFront}
            />
          </GridItem>
          <GridItem>
            <InputAndDragAndDrop
              title="Aadhaar Card Back"
              name="aadhaarCardBack"
              url={values?.aadhaarCardBack}
            />
          </GridItem>
        </Grid>
        </Box>
        {/* Image Upload Fields */}
         <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
        <Heading fontSize="lg" mb={1} color={"#1A202C"}>
          Upload Pan Card
        </Heading>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 9 of 9</Text>
          </Flex>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={4}
          mb={6}
        >
          <GridItem>
            <InputAndDragAndDrop
              title="Pan Card Front"
              name="panCardFront"
              url={values?.panCardFront}
            />
          </GridItem>
          <GridItem>
            <InputAndDragAndDrop
              title="Pan Card Back"
              name="panCardBack"
              url={values?.panCardBack}
            />
          </GridItem>
        </Grid>
        

        {/* <Box textAlign="right">
          <Button type="submit" colorScheme="teal" borderRadius={0}>
            Submit
          </Button>
        </Box> */}
         <Flex justifyContent={"flex-end"} gap={4}>
            <Link to="/inventory/driver">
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
