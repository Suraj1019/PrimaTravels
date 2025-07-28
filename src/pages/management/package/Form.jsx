import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Text,
  Input,
  Select,
  Flex,
  GridItem,
  HStack,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionIcon,
  AccordionPanel,
  IconButton,
  Grid,
  Image,
  VStack,
  Heading,
  FormLabel,
  Textarea,
} from "@chakra-ui/react";
import { MdOutlineAddBox } from "react-icons/md";
import { RxCrossCircled } from "react-icons/rx";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { IoIosCloseCircle } from "react-icons/io";
import { FaRegImage } from "react-icons/fa6";
import FloatingLabelInput from "../../../components/FloatInput";
import MultiSelect from "../../../components/MultiSelect";
import LabelInput from "../../../components/Input";
import PickupTime from "../../../components/PickupTime";
import InputTime from "../../../components/InputTime";
import InputAndDragAndDrop from "../../../components/InputWithDragAndDrop";

const Form = ({ data, setData, handleSubmit, formRef, isEditMode = false }) => {
  const [preview, setPreview] = useState(null);
  const [days, setDays] = useState([]);
  const [editorContent, setEditorContent] = useState({});
  const navigate = useNavigate();

  const activities = ["Adventure", "Relaxation", "Culture"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddDay = () => {
    setDays((prevDays) => [...prevDays, prevDays.length + 1]);
  };

  const handleRemoveDay = (day) => {
    setDays((prevDays) => prevDays.filter((d) => d !== day));
    setEditorContent((prevContent) => {
      const newContent = { ...prevContent };
      delete newContent[day];
      return newContent;
    });
  };

  const handleEditorChange = (day, content) => {
    setEditorContent((prevContent) => ({
      ...prevContent,
      [day]: content,
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const journey = days.map((day) => ({
      day,
      description: editorContent[day] || "",
    }));

    const formDataObj = { ...data, journey };
    const formData = new FormData();
    Object.entries(formDataObj).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value);
      }
    });

    handleSubmit(formData);
  };

  const prepopulateDays = () => {
    if (data?.journey?.length) {
      const existingDays = data.journey.map((entry) => entry.day);
      const existingContent = data.journey.reduce((acc, entry) => {
        acc[entry.day] = entry.description;
        return acc;
      }, {});
      setDays(existingDays);
      setEditorContent(existingContent);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setPreview(imageURL);
    }
  };

  const handleRemovePreview = () => {
    setPreview(null);
  };

  useEffect(() => {
    if (isEditMode && data) {
      prepopulateDays();
    }
  }, [data, isEditMode]);

  return (
    <Box>
      <form ref={formRef} onSubmit={handleFormSubmit}>
        {/* Image Upload */}
        {/* {preview ? (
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
              src={preview}
              alt="Preview" */}
        {/* //   w="100%"
            //   h="100%"
            //   objectFit="cover"
            //   borderRadius="md"
            // />
            // <IconButton */}
        {/* //   icon={<IoIosCloseCircle />}
            //   size="sm"
          //     position="absolute"
          //     top="4px"
          //     right="4px"
          //     aria-label="Change Image"
          //     onClick={handleRemovePreview}
          //     bg="white"
          //     color="black"
          //     borderRadius="md"
          //     _hover={{ bg: "gray.100" }}
          //   />
          // </Box>
        // ) : (
        //   <Flex */}
        {/* //     as="label"
        //     align="center"
        //     justify="center"
        //     w="260px"
        //     h="120px"
        //     border="2px solid orange"
        //     bg="orange.100"
        //     color="orange.500"
        //     mb={6}
          //   cursor="pointer"
          //   borderRadius="md"
          // >
          //   <VStack>
          //     <FaRegImage />
          //     <Text fontSize="sm">Upload Car Image</Text>
          //   </VStack>
          //   <Input */}
        {/* //     type="file"
          //     accept="image/*"
          //     display="none"
          //     name="image"
          //     onChange={handleFileChange}
          //   />
          // </Flex>
        )} */}
        <Box px={6} py={8} borderRadius={"lg"} bg={"white"} my={"2rem"}>
          <Heading fontSize="lg" mb={1} color={"#1A202C"}>
            Vehicle Segement Information
          </Heading>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <LabelInput
                placeholder={"Enter Unique Code"}
                label={"Unique Package Code"}
                name={"uniqueCode"}
                // borderRadius="0"
                value={data?.["uniqueCode"] || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder={"Enter Description"}
                label={"Package Details"}
                name={"packageDetails"}
                // borderRadius="0"
                value={data?.["packageDetails"] || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
            </GridItem>
          </Grid>
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
            gap={4}
            mb={6}
          >
            <GridItem>
              <FormLabel fontSize="sm" htmlFor="startLocation">Start Location</FormLabel>
              <Select
                name="startLocation"
                value={data.startLocation}
                onChange={handleInputChange}
                placeholder="Select Your city"
                _placeholder={{ fontSize: "sm", fontcolor: "grey.300" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                h={"56px"}
              >
                {[{ "_id": 1, "name": "Mumbai" }].map((option) => (
                  <option key={option._id} value={option._id}>
                    {option.name}
                  </option>
                ))}
              </Select>
            </GridItem>
            <GridItem>
              <FormLabel fontSize="sm" htmlFor="endLocation">End Location</FormLabel>
              <Select
                name="endLocation"
                value={data.endLocation}
                onChange={handleInputChange}
                placeholder="Select Your city"
                _placeholder={{ fontSize: "sm", fontcolor: "grey.300" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                h={"56px"}
              >
                {[{ "_id": 1, "name": "Pune" }].map((option) => (
                  <option key={option._id} value={option._id}>
                    {option.name}
                  </option>
                ))}
              </Select>
            </GridItem>
            <GridItem>
              <InputTime data={data} handleInputChange={handleInputChange} name="Time" variant={"filled"} label={"Time"} />
            </GridItem>
            <GridItem>
              <FormLabel fontSize="sm" htmlFor="activities">Select your activity</FormLabel>
              <Select
                name="activities"
                value={data.activities}
                onChange={handleInputChange}
                placeholder="Select your activity"
                _placeholder={{ fontSize: "sm", fontcolor: "grey.300" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                h={"56px"}
              >
                {activities.map((option, index) => (
                  <option key={index + 1} value={option._id}>
                    {option}
                  </option>
                ))}
              </Select>
            </GridItem>
            <GridItem>
              <FormLabel fontSize="sm" htmlFor="category">Category</FormLabel>
              <Select
                name="category"
                value={data.category}
                onChange={handleInputChange}
                placeholder=" Select Your Category"
                _placeholder={{ fontSize: "sm", fontcolor: "grey.300" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                h={"56px"}
              >
                <option value="" disabled>
                  Select Category
                </option>
                <option value="adventure">Adventure</option>
                <option value="budget">Budget</option>
              </Select>
            </GridItem>
            <GridItem>
              <FormLabel fontSize="sm" htmlFor="packageType">Select Package Type</FormLabel>
              <Select
                name="packageType"
                value={data.packageType}
                onChange={handleInputChange}
                placeholder="Select Package Type"
                _placeholder={{ fontSize: "sm", fontcolor: "grey.300" }}
                variant={"filled"}
                borderRadius={"lg"}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px blue.500",
                }}
                h={"56px"}
              >
                <option value="" disabled>
                  Select Package Type
                </option>
                <option value="hills">Hills</option>
                <option value="historic">Historic</option>
                <option value="luxury">Luxury</option>
                <option value="desert">Desert</option>
                <option value="cityTour">City Tour</option>
                <option value="beach">Beach</option>
                <option value="adventure">Adventure</option>
                <option value="wildlife">Wildlife</option>
                <option value="religious">Religious</option>
                <option value="heritage">Heritage</option>
                <option value="wellness">Wellness</option>
                <option value="foodTour">Food Tour</option>
                <option value="romantic">Romantic</option>
              </Select>
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder={"Customer Notes"}
                label={"Customer Notes"}
                name={"customerNote"}
                // borderRadius="0"
                value={data?.["customerNote"] || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
            </GridItem>
            <GridItem>
              <LabelInput
                placeholder={"Travellers"}
                label={"Travellers"}
                name={"travellers"}
                // borderRadius="0"
                value={data?.["travellers"] || ""}
                onChange={handleInputChange}
                isRequired={true}
              />
            </GridItem>
            {/* {[
              { name: "uniqueCode", placeholder: "Enter Unique Code", label: "Unique Package Code" },
              { name: "packageDetails", placeholder: "Enter Description", label: "Package Details" },
              { name: "startLocation", placeholder: "Select Your city", label: "Start Location" },
              { name: "endLocation", placeholder: "Select your city", label: "End Location" },
              { name: "Time", placeholder: "Select your time", label: "Time" },
              { name: "activity", placeholder: "Select your activity", label: "Activities" },
              { name: "category", placeholder: "Select your category", label: "Select Category" },
              { name: "package", placeholder: "Select package type", label: "Select Package Type" },
              { name: "customerNote", placeholder: "Customer Notes", label: "Customer Notes" },
              { name: "Travellers", placeholder: "Travellers" },
            ].map(({ name, placeholder, label }) => (
              <GridItem key={name}>
                <LabelInput
                  placeholder={placeholder}
                  label={label}
                  name={name}
                  // borderRadius="0"
                  value={data?.[name] || ""}
                  onChange={handleInputChange}
                  isRequired={true}
                />
              </GridItem>
            ))}
            <GridItem>
              <MultiSelect
                placeholder="Select Activities"
                listvalue={activities}
                value={data?.activities || []}
                onChangeHandler={handleInputChange}
                name="activities"
              />
            </GridItem> */}
            {/* <GridItem>
              <Select
                name="category"
                value={data?.category || ""}
                onChange={handleInputChange}
                required
                borderRadius="0"
              >
                <option value="" disabled>
                  Select Category
                </option>
                <option value="adventure">Adventure</option>
                <option value="budget">Budget</option>
              </Select>
            </GridItem> */}
            {/* <GridItem>
              <Select
                name="packageType"
                value={data?.packageType || ""}
                onChange={handleInputChange}
                required
                borderRadius="0"
              >
                <option value="" disabled>
                  Select Package Type
                </option>
                <option value="hills">Hills</option>
                <option value="historic">Historic</option>
                <option value="luxury">Luxury</option>
                <option value="desert">Desert</option>
                <option value="cityTour">City Tour</option>
                <option value="beach">Beach</option>
                <option value="adventure">Adventure</option>
                <option value="wildlife">Wildlife</option>
                <option value="religious">Religious</option>
                <option value="heritage">Heritage</option>
                <option value="wellness">Wellness</option>
                <option value="foodTour">Food Tour</option>
                <option value="romantic">Romantic</option>
              </Select>
            </GridItem> */}
          </Grid>
        </Box>

        <Box px={6} py={6} borderRadius={"lg"} bg={"white"} my={"2rem"}>
          <Heading fontSize="lg" mb={1} color={"#1A202C"} py={4}>
            Inclusions and Exclusions
          </Heading>
          <Textarea
            value={data?.["inclusionsAndExclusions"] || ""}
            placeholder="Write about Inclusions and Exclusions"
            // w={"50%"}
            borderRadius={"lg"}
            // borderColor={"gray.500"}

            onChange={handleInputChange}
            variant={"filled"}
            resize="none"
            isRequired={true}
            pb={6}
          />
          <Heading fontSize="lg" mb={1} color={"#1A202C"} py={4}>
            Cancellation Policy
          </Heading>
          <Textarea
            value={data?.["cancellationPolicy"] || ""}
            placeholder="Write about Cancellation Policy"
            borderRadius={"lg"}
            onChange={handleInputChange}
            variant={"filled"}
            resize="none"
            isRequired={true}
            pb={6}
          />
        </Box>




        <Grid templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          // lg: "repeat(4,1fr)",
        }}
          gap={4}
          mb={6}>
          <GridItem>
            <InputAndDragAndDrop
              title="Upload Car Image"
              name="carImage"
              url={data?.image}
            />
            {/* </Box> */}
          </GridItem>
          <GridItem >
            {/* Save and Cancel Buttons */}
            <Flex h={"100%"} justifyContent="flex-end" alignItems={"flex-end"} gap={4}>
              <Link to="/management/packages">
                <Button
                  variant="outline"
                  borderColor="#396AFF"
                  borderWidth={2}
                  color="#396AFF"
                  size={"sm"}
                  bg="white"
                  _hover={{
                    border: "none",
                    bg: "grey",
                    color: "black"
                  }}
                  borderRadius={5}
                  px={35}
                  fontWeight={600}
                  py={5}
                  type="reset"
                >
                  Cancel
                </Button>
              </Link>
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

        {/* Days Section */}
        {/* <Text fontWeight="bold" mb={4}>
          Add Your Day in Package
        </Text>
        <Accordion allowToggle>
          {days?.map((day) => (
            <AccordionItem key={day}>
              <h2>
                <AccordionButton>
                  <Box as="span" flex="1" textAlign="left">
                    <Text fontSize="sm" fontWeight="bold">
                      Day {day}
                    </Text>
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={4} bg={"gray.50"}>
                <ReactQuill
                  value={editorContent[day] || ""}
                  onChange={(content) => handleEditorChange(day, content)}
                  placeholder={`Write about Day ${day}`}
                />
                <IconButton
                  aria-label="Remove Day"
                  icon={<RxCrossCircled />}
                  colorScheme="red"
                  onClick={() => handleRemoveDay(day)}
                  mt={2}
                />
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion> */}

        {/* Add Day Button */}
        {/* <HStack justify="end" mb={6} mt={6}>
          <Button
            leftIcon={<MdOutlineAddBox />}
            size="sm"
            colorScheme="orange"
            variant="outline"
            borderRadius={0}
            onClick={handleAddDay}
          >
            Add Day
          </Button>
        </HStack> */}

        {/* inclusions */}
        {/* <Box mb={4}>
          <Text fontWeight="bold" mb={4}>
            Inclusions and Exclusions
          </Text>

          <ReactQuill
            value={data?.inclusionsAndExclusions || ""}
            onChange={(value) =>
              handleInputChange("inclusionsAndExclusions", value)
            }
            placeholder={`Write about Inclusions and Exclusions`}
          />
        </Box> */}

        {/* cancellation policy */}
        {/* <Box mb={4}>
          <Text fontWeight="bold" mb={4}>
            Cancellation Policy
          </Text>

          <ReactQuill
            value={data?.cancellationPolicy || ""}
            onChange={(value) => handleInputChange("cancellationPolicy", value)}
            placeholder={`Write about Cancellation Policy`}
          />
        </Box> */}
        {/* Action Buttons */}
        {/* <Flex justify="flex-end" gap={4}>
          <Button
            size="md"
            variant="outline"
            borderRadius={0}
            onClick={() => navigate("/management/packages")}
          >
            Cancel
          </Button>
          <Button size="md" colorScheme="blue" borderRadius={0} type="submit">
            {isEditMode ? "Update" : "Save"}
          </Button>
        </Flex> */}
      </form>
    </Box>
  );
};
Form.propTypes = {
  data: PropTypes.object.isRequired,
  setData: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  formRef: PropTypes.object,
  isEditMode: PropTypes.bool,
};

export default Form;
