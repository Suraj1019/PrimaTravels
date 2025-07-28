/* eslint-disable react/prop-types */
import {
  Box,
  Flex,
  IconButton,
  Image,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { FaRegImage } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";

const ImageInputAndPreview = ({ title, name, url }) => {
  const [previewValue, setPreviewValue] = useState(url);
  const [display, setDisplay] = useState(url ? "none" : "flex");

  const handleInputChange = (e) => {
    const file = e?.target?.files[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      setPreviewValue(fileUrl);
    }
  };

  const handleRemoveChange = () => {
    setPreviewValue(null);
  };

  useEffect(() => {
    setPreviewValue(url);
  }, [url]);

  useEffect(() => {
    setDisplay(previewValue ? "none" : "flex");
  }, [previewValue]); // ✅ Update display whenever previewValue changes

  return (
    <Box w="100%">
      {/* Preview Section */}
      {previewValue && (
        <Box
          position="relative"
          w="100%"
          h="120px"
          bg="orange.100"
          mb={6}
          borderRadius={0}
        >
          <Box position="relative" w="100%" h="100%">
            <Image
              src={previewValue}
              alt="Preview"
              w="100%"
              h="100%"
              objectFit="cover"
              borderRadius={0}
            />
            <Text
              position="absolute"
              bottom={0}
              left={0}
              w="100%"
              textAlign="center"
              color="white"
              fontSize="sm"
              bg="rgba(0, 0, 0, 0.5)"
              p={1}
              textShadow="2px 2px 4px rgba(0, 0, 0, 0.8)"
            >
              {title}
            </Text>
          </Box>

          <IconButton
            icon={<IoIosCloseCircle />}
            size="sm"
            position="absolute"
            top="4px"
            right="4px"
            aria-label="Remove Image"
            onClick={handleRemoveChange}
            bg="white"
            color="black"
            borderRadius={0}
            _hover={{ bg: "gray.100" }}
          />
        </Box>
      )}

      {/* File Upload Section */}
      <Flex
        as="label"
        align="center"
        justify="center"
        w="100%"
        h="120px"
        border="2px dashed #1849D6"
        bg="#fffff"
        color="orange.500"
        my={4}
        cursor="pointer"
        borderRadius={"lg"}
        display={display} // ✅ Controlled by previewValue state
      >
        <VStack>
          <FaRegImage />
          <Text fontSize="sm">{title}</Text>
        </VStack>
        <Input
          type="file"
          accept="image/*"
          name={name}
          onChange={handleInputChange}
          display="none"
        />
      </Flex>
    </Box>
  );
};

export default ImageInputAndPreview;
