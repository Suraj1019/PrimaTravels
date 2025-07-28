/* eslint-disable react/prop-types */
import {
  Box,
  Button,
  Flex,
  FormLabel,
  // Flex,
  Grid,
  GridItem,
  Heading,
  Select,
  Text,
  useToast,
} from "@chakra-ui/react";
import { useEffect } from "react";
import FloatingLabelInput from "../../../components/FloatInput";
// import states from "../../../constants/states.json";
import { fetchAllVehiclesList } from "../../../actions/management.action";
import { IoPersonRemove } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import ImageInputAndPreview from "../../../components/ImageInputAndPreview";
import { useFormik } from "formik";
import vendorValidationSchema from "./validation";
import LabelInput from "../../../components/Input";
import InputAndDragAndDrop from "../../../components/InputWithDragAndDrop";
import { Link } from "react-router-dom";

const Form = ({
  data,
  handleSubmit,
  formRef,
  vendorContacts,
  setVendorContacts,
}) => {
  const toast = useToast();

  const organisationTypes = [
    "Private Limited",
    "Public Limited",
    "Sole Proprietorship",
    "Partnership",
  ];

  const initValues = {
    // Vendor Information
    vendorName: data?.vendorName || "",
    phoneNumber: data?.phoneNumber || "",
    whatsappNumber: data?.whatsappNumber || "",
    vendorEmail: data?.vendorEmail || "",
    states: data?.states || [],

    // KYC Information (Common)
    vendorType: data?.vendorType || "",

    // KYC - Individual
    aadhaarNumberIndividual: data?.aadhaarNumberIndividual || "",
    panNumberIndividual: data?.panNumberIndividual || "",
    aadhaarCardFront: data?.aadhaarCardFront || "",
    aadhaarCardBack: data?.aadhaarCardBack || "",
    panCardFront: data?.panCardFront || "",
    panCardBack: data?.panCardBack || "",

    // KYC - Organisation
    organisationType: data?.organisationType || "",
    companyName: data?.companyName || "",
    companyPanNumber: data?.companyPanNumber || "",
    gstin: data?.gstin || "",
    gstState: data?.gstState || "",
    ownerAadhaarNumber: data?.ownerAadhaarNumber || "",

    // Organisation Address
    organisationAddress: data?.organisationAddress || "",
    organisationCity: data?.organisationCity || "",
    organisationState: data?.organisationState || "",
    organisationPincode: data?.organisationPincode || "",
    organisationCountry: data?.organisationCountry || "",

    // Vendor Contacts (array of objects)
    vendorContacts: data?.vendorContacts?.length
      ? data?.vendorContacts
      : [{ name: "", mobile: "", email: "" }],

    // Basic Parameters
    vendorRating: data?.vendorRating || 1,
    vendorPrioritisation: data?.vendorPrioritisation || 1,
    vendorStatus: data?.vendorStatus || 0,
    additionalDetails: data?.additionalDetails || "",
  };

  const { values, errors, handleChange, handleBlur, setFieldValue } = useFormik({
    initialValues: initValues,
    validationSchema: vendorValidationSchema,
    enableReinitialize: true,
  });



  // Handle input change for normal fields
  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setData((prevData) => ({
  //     ...prevData,
  //     [name]: value,
  //   }));
  // };

  const handleVendorContactsInput = (e, parentKey, index) => {
    const { name, value } = e.target;
    setVendorContacts((prevData) => {
      const updatedContacts = [...prevData]; // Copy the array
      updatedContacts[index] = {
        ...updatedContacts[index],
        [name]: value.replace(/\D/g, "").slice(0,10),
      };
      return updatedContacts;
    });
  };

  const handleAddNewContacts = () => {
    setVendorContacts((prevData) => [
      ...prevData,
      { name: "", email: "", phone: "" },
    ]);
  };

  const handleRemoveContact = (index) => {
    let filteredArr = vendorContacts.filter((ele, iex) => {
      if (iex != index) return true;
    });
    setVendorContacts(filteredArr);
  };

  useEffect(() => {
    fetchAllVehiclesList()
      ?.then((res) => {
        console?.log(res, data);
      })
      ?.catch((error) => {
        console?.log(error);
        toast({
          title: "Error",
          description: "Unable to fetch Vehicle Segment",
          status: "error",
        });
      });
  }, []);

  return (
    <Box >
      <form ref={formRef} onSubmit={handleSubmit}>
        {/* Vendor Information */}
        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
          <Heading fontSize="lg" mb={4} color={"#1A202C"}>
            Vendor Information
          </Heading>
          <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}>Please Basic Info</Text>
            <Text color={"#90A3BF"}>Step 1 of 2</Text>
          </Flex>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <LabelInput
                placeholder="Enter name"
                label="Vendor Name"
                name="vendorName"
                isRequired={true}
                value={values.vendorName}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              {errors.vendorName && (
                <Text color="red.500" fontSize="xs">
                  {errors.vendorName}
                </Text>
              )}
            </GridItem>

            <GridItem>
              <LabelInput
                placeholder="Enter Mobile Number"
                label="Mobile Number"
                name="phoneNumber"
                type={"tel"}
                isRequired={true}
                value={values?.phoneNumber}
                onChange={(e) => {
                  const numericValue = e.target.value.replace(/\D/g, "");
                  setFieldValue("phoneNumber", numericValue);
                }}
                onBlur={handleBlur}
                hint={"Hint: Enter mobile number eg.9783426453"}
              />
              {errors.phoneNumber && (
                <Text color="red.500" fontSize="xs">
                  {errors.phoneNumber}
                </Text>
              )}
            </GridItem>

            <GridItem>
              <LabelInput
                placeholder="Enter WhatsApp Number"
                label="WhatsApp Number"
                name="whatsappNumber"
                type={"tel"}
                isRequired={false}
                value={values?.whatsappNumber}
                onChange={(e) => {
                  const numericValue = e.target.value.replace(/\D/g, "");
                  setFieldValue("whatsappNumber", numericValue);
                }}
                onBlur={handleBlur}
                hint={"Hint: Enter whatsapp number eg.9783426453"}
              />
              {errors.whatsappNumber && (
                <Text color="red.500" fontSize="xs">
                  {errors.whatsappNumber}
                </Text>
              )}
            </GridItem>

            <GridItem>
              <LabelInput
                placeholder="Enter Vendor Email"
                label="Vendor Email"
                name="vendorEmail"
                isRequired
                value={values?.vendorEmail}
                onChange={handleChange}
                onBlur={handleBlur}
                hint={'Hint: Your email should include "@" and a domain name'}
              />
              {errors.vendorEmail && (
                <Text color="red.500" fontSize="xs">
                  {errors.vendorEmail}
                </Text>
              )}
            </GridItem>
            {/* <GridItem>
            <Select
              placeholder="Select State"
              name="states"
              isRequired
              value={values?.states}
              onChange={handleChange}
              onBlur={handleBlur}
              borderRadius={0}
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </Select>
            {errors.states && (
              <Text color="red.500" fontSize="xs">
                {errors.states}
              </Text>
            )}
          </GridItem> */}
          </Grid>

          {/* KYC Information */}
          <Heading fontSize="lg" mb={6} color={"#1A202C"}>
            KYC Information
          </Heading>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <Select
                placeholder="Vendor Type"
                name="vendorType"
                value={values?.vendorType || ""}
                required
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
                <option value="individual" defaultChecked>
                  Individual
                </option>
                <option value="organisation">Organisation</option>
              </Select>
              {errors.vendorType && (
                <Text color="red.500" fontSize="xs">
                  {errors.vendorType}
                </Text>
              )}
            </GridItem>
          </Grid>

          {values?.vendorType === "individual" && (
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(1, 1fr)" }}
              gap={4}
              mb={6}
            >
              <Grid
                templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
                gap={4}
                mb={6}
              >
                <GridItem>
                  <LabelInput
                    placeholder="Enter Aadhaar Number"
                    label="Aadhaar Number"
                    name="aadhaarNumberIndividual"
                    type={"number"}
                    value={values?.aadhaarNumberIndividual}
                    onChange={(e) => {
                      const numericValue = e.target.value.replace(/\D/g, "").slice(0, 12);
                      setFieldValue("aadhaarNumberIndividual", numericValue);
                    }}
                    onBlur={handleBlur}
                    hint={"Hint: Enter your 12-digit Aadhaar number (e.g., 1234 5678 9012)"}
                  />
                  {errors.aadhaarNumberIndividual && (
                    <Text color="red.500" fontSize="xs">
                      {errors.aadhaarNumberIndividual}
                    </Text>
                  )}
                </GridItem>
                <GridItem>
                  <LabelInput
                    placeholder="Enter PAN Number"
                    label="Enter Pan Number"
                    name="panNumberIndividual"
                    value={values?.panNumberIndividual}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    hint={"Hint: Enter your 10-character PAN (e.g., ABCPE1234F)"}
                  />
                  {errors?.panNumberIndividual && (
                    <Text color="red.500" fontSize="xs">
                      {errors.panNumberIndividual}
                    </Text>
                  )}
                </GridItem>
              </Grid>
              <Grid
                templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
                gap={4}
                mb={6}
              >
                <InputAndDragAndDrop
                  title="Upload Aadhaar Card Front"
                  name="aadhaarCardFront"
                  url={data?.aadhaarCardFront}
                />
                <InputAndDragAndDrop
                  title="Upload Aadhaar Card Back"
                  name="aadhaarCardBack"
                  url={data?.aadhaarCardBack}
                />
                <InputAndDragAndDrop
                  title="Upload PAN Card"
                  name="panCardFront"
                  url={data?.panCardFront}
                />
                {/* <InputAndDragAndDrop
              title="PAN Card Back"
              name="panCardBack"
              url={data?.panCardBack}
            /> */}
              </Grid>
            </Grid>
          )}

          {values?.vendorType === "organisation" && (
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={4}
              mb={6}
            >
              <InputAndDragAndDrop
                title="Upload Aadhaar Card Front"
                name="aadhaarCardFront"
                url={data?.aadhaarCardFront}
              />
              <InputAndDragAndDrop
                title="Upload Aadhaar Card Back"
                name="aadhaarCardBack"
                url={data?.aadhaarCardBack}
              />
              <InputAndDragAndDrop
                title="Upload Pan Card Front"
                name="panCardFront"
                url={data?.panCardFront}
              />
              <InputAndDragAndDrop
                title="Upload Pan Card Back"
                name="panCardBack"
                url={data?.panCardBack}
              />
              <GridItem>
                <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"organisationType"}>Organisation Type</FormLabel>
                <Select
                  placeholder="Select Organisation Type"
                  name="organisationType"
                  isRequired={true}
                  value={values?.organisationType || ""}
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
                  {organisationTypes?.map((org) => (
                    <option key={org} value={org}>
                      {org}
                    </option>
                  ))}
                </Select>
                {errors?.organisationType && (
                  <Text color="red.500" fontSize="xs">
                    {errors?.organisationType}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter company name"
                  label="Company Name"
                  name="companyName"
                  value={values?.companyName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isRequired={true}
                />
                {errors.companyName && (
                  <Text color="red.500" fontSize="xs">
                    {errors.companyName}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter company PAN number"
                  label="Company PAN Number"
                  name="companyPanNumber"
                  value={values?.companyPanNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isRequired={true}
                  hint={"Hint: Enter company 10-character PAN (e.g., ABCDE1234F)"}
                />
                {errors.companyPanNumber && (
                  <Text color="red.500" fontSize="xs">
                    {errors.companyPanNumber}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter GSTIN"
                  label="GSTIN"
                  name="gstin"
                  value={values?.gstin}
                  onChange={(e) => {
                      const numericValue = e.target.value.slice(0, 15);
                      setFieldValue("gstin", numericValue);
                    }}
                  onBlur={handleBlur}
                  isRequired={false}
                  hint={"Hint: Enter your 15-character GSTIN (e.g., 22AAAAA0000A1Z5)"}
                />
                {errors.gstin && (
                  <Text color="red.500" fontSize="xs">
                    {errors.gstin}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter GST State"
                  label={"GST State"}
                  name="gstState"
                  value={values?.gstState}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isRequired={false}
                />
                {errors.gstState && (
                  <Text color="red.500" fontSize="xs">
                    {errors.gstState}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter owner Aadhaar number"
                  label={"Owner Aadhaar Number"}
                  name="ownerAadhaarNumber"
                  type={"number"}
                  value={values?.ownerAadhaarNumber}
                  onChange={(e) => {
                    const numericValue = e.target.value.replace(/\D/g, "").slice(0, 12);
                    setFieldValue("ownerAadhaarNumber", numericValue);
                  }}
                  onBlur={handleBlur}
                  isRequired={true}
                  hint={"Hint: Enter your 12-digit Aadhaar number (e.g., 1234 5678 9012)"}
                />
                {errors.ownerAadhaarNumber && (
                  <Text color="red.500" fontSize="xs">
                    {errors.ownerAadhaarNumber}
                  </Text>
                )}
              </GridItem>
            </Grid>
          )}

          {/* vendor contacts */}
          {values?.vendorType === "organisation" && (
            <>
              <Heading fontSize="lg" mb={4} color={"#1A202C"}>
                Vendor Contacts
              </Heading>
              <Box gap={4} mb={6}>
                {vendorContacts?.length > 0 &&
                  vendorContacts?.map((contact, index) => (
                    <Flex
                      key={contact?.contactNumber}
                      wrap={"wrap"}
                      gap={4}
                      mb={4}
                    >
                      <LabelInput
                        placeholder="Enter Contact Name"
                        label={"Contact Name"}
                        name="name"
                        value={contact?.name}
                        onChange={(e) =>
                          handleVendorContactsInput(e, "name", index)
                        }
                      />

                      <LabelInput
                        placeholder="Enter Contact Number"
                        label={"Contact Number"}
                        name="mobile"
                        type={"number"}
                        value={contact?.mobile}
                        onChange={(e) =>
                          handleVendorContactsInput(e, "mobile", index)
                        }
                        hint={"Hint: Enter contact number eg.9783426453"}
                      />
                      <LabelInput
                        placeholder="Enter email"
                        label={"Email"}
                        name="email"
                        value={contact?.email}
                        onChange={(e) =>
                          handleVendorContactsInput(e, "email", index)
                        }
                        hint={'Hint: Your email should include "@" and a domain name (e.g., user@domain.com)'}
                      />
                      <Button
                        onClick={() => handleRemoveContact(index)}
                        variant={"ghost"}
                        colorScheme="blue"
                        hidden={vendorContacts?.length <= 1}
                        _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
                        borderRadius={"lg"}
                        _focus={{
                          borderColor: "blue.500",
                          boxShadow: "0 0 0 1px blue.500",
                        }}
                        w={"100%"}
                        h={"56px"}
                      >
                        <IoPersonRemove />
                      </Button>
                    </Flex>
                  ))}
              </Box>
              <Grid gap={4} mb={6}>
                <GridItem>
                  <Button
                    onClick={handleAddNewContacts}
                    width={"100%"}
                    variant="outline"
                    colorScheme="gray"
                    borderRadius={0}
                  >
                    <IoMdAdd />
                  </Button>
                </GridItem>
              </Grid>
            </>
          )}

          {/* org address */}
          {values?.vendorType === "organisation" && (
            <Heading fontSize="lg" mb={4} color={"#1A202C"}>
              Org Address
            </Heading>
          )}
          {values?.vendorType === "organisation" && (
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={4}
              mb={6}
            >
              <GridItem>
                <LabelInput
                  placeholder="Enter Organisation Address"
                  label={"Organisation Address"}
                  name="organisationAddress"
                  value={values?.organisationAddress}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.organisationAddress && (
                  <Text color="red.500" fontSize="xs">
                    {errors.organisationAddress}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter City"
                  label={"City"}
                  name="organisationCity"
                  value={values?.organisationCity}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.organisationCity && (
                  <Text color="red.500" fontSize="xs">
                    {errors.organisationCity}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter State"
                  label={"State"}
                  name="organisationState"
                  value={values?.organisationState}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.organisationState && (
                  <Text color="red.500" fontSize="xs">
                    {errors.organisationState}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter Pin Code"
                  label={"Pin Code"}
                  name="organisationPincode"
                  value={values?.organisationPincode}
                  // onChange={handleChange}
                  onChange={(e) => {
                  const numericValue = e.target.value.replace(/\D/g, "").slice(0,6);
                  setFieldValue("organisationPincode", numericValue);
                }}
                  onBlur={handleBlur}
                  hint={"Hint: Add 6 digit valid pincode e. g. 400032"}
                />
                {errors.organisationPincode && (
                  <Text color="red.500" fontSize="xs">
                    {errors.organisationPincode}
                  </Text>
                )}
              </GridItem>
              <GridItem>
                <LabelInput
                  placeholder="Enter Country"
                  label={"Country"}
                  name="organisationCountry"
                  value={values?.organisationCountry}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.organisationCountry && (
                  <Text color="red.500" fontSize="xs">
                    {errors.organisationCountry}
                  </Text>
                )}
              </GridItem>
            </Grid>
          )}
        </Box>
        {/* basic parameters */}
        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
          <Heading fontSize="lg" mb={4} color={"#1A202C"}>
            Basic Parameters
          </Heading>
          <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} mb={6}>
            <Text color={"#90A3BF"}></Text>
            <Text color={"#90A3BF"}>Step 2 of 2</Text>
          </Flex>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <Select
                name="vendorRating"
                value={values?.vendorRating}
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
                <option value={1}>⭐ - Poor</option>
                <option value={2}>⭐⭐ - Fair</option>
                <option value={3}>⭐⭐⭐ - Good</option>
                <option value={4}>⭐⭐⭐⭐ - Very Good</option>
                <option value={5}>⭐⭐⭐⭐⭐ - Excellent</option>
              </Select>
            </GridItem>

            <GridItem>
              <Select
                name="vendorPrioritisation"
                value={values?.vendorPrioritisation}
                onChange={handleChange}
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
                <option value={1}>Low</option>
                <option value={2}>Medium</option>
                <option value={3}>High</option>
                <option value={4}>Critical</option>
              </Select>
            </GridItem>

            <GridItem>
              <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"organisationType"}>Status</FormLabel>
              <Select
                name="vendorStatus"
                value={values?.vendorStatus}
                onChange={handleChange}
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
                <option value={0}>Off Duty</option>
                <option value={1}>On Duty</option>
                <option value={2}>Idle</option>
                <option value={3}>On Break</option>
              </Select>
            </GridItem>

            <GridItem>
              <LabelInput
                placeholder="Enter Additional Details"
                label={"Additional Details"}
                name="additionalDetails"
                value={values?.additionalDetails}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.additionalDetails && (
                <Text color="red.500" fontSize="xs">
                  {errors.additionalDetails}
                </Text>
              )}
            </GridItem>
          </Grid>


          {/* Submit Button */}
          {/* <Box textAlign="right">
          <Button type="submit" colorScheme="teal" borderRadius={0}>
            Submit
          </Button>
        </Box> */}
          <Flex justifyContent={"flex-end"} gap={4}>
            <Link to="/inventory/vendor">
              <Button type="reset" color={"#396AFF"} variant={"outline"} border={"2px solid #396AFF"} borderRadius={"md"} px={10}>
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
