/* eslint-disable react/prop-types */
import {
    Box,
    Flex,
    Heading,
    IconButton,
    Image,
    Input,
    Text,
    VStack,
    useToast,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { FaRegImage } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";
import { ImFolderUpload } from "react-icons/im";

const InputAndDragAndDrop = ({ title, name, url }) => {
    const [previewValue, setPreviewValue] = useState(url);
    const [display, setDisplay] = useState(url ? "none" : "flex");
    const [isDragging, setIsDragging] = useState(false);
    const inputRef = useRef(null);
    const toast = useToast();

    const handleInputChange = (e) => {
        const file = e?.target?.files?.[0];
        if (file && file.type.startsWith("image/")) {
            const fileUrl = URL.createObjectURL(file);
            setPreviewValue(fileUrl);
        } else {
            toast({
                title: "Invalid file",
                description: "Please select a valid image file.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith("image/")) {
            const fakeEvent = { target: { name, files: [file] } };
            handleInputChange(fakeEvent);
        } else {
            toast({
                title: "Invalid file",
                description: "Only image files are supported.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const handleRemoveChange = () => {
        setPreviewValue(null);
        setDisplay("flex");
        if (inputRef.current) inputRef.current.value = ""; // clear file input
    };

    useEffect(() => {
        setPreviewValue(url);
    }, [url]);

    useEffect(() => {
        setDisplay(previewValue ? "none" : "flex");
    }, [previewValue]);

    return (
        // <Box w="100%" borderRadius={"lg"}>
            <Flex flexDirection={"column"} justifyContent={"flex-start"}  alignItems={"flex-start"} boxShadow="0 -4px 12px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(0, 0, 0, 0.05)"  p={4} borderRadius={"lg"} bg="white" w={previewValue ? "60%" : "100%"}>
                <Heading fontSize="md" mb={2} color={"#1A202C"} alignSelf={"flex-start"}>
                    {title}
                </Heading>
                {/* Preview Section */}
                {previewValue && (
                    <Box
                        position="relative"
                        w="100%"
                        h="150px"
                        bg="orange.100"
                        my={6}
                        borderRadius={"md"}
                    >
                        <Box position="relative" w="100%" h="100%">
                            <Image
                                src={previewValue}
                                alt="Preview"
                                w="100%"
                                h="100%"
                                objectFit="cover"
                                borderRadius={"md"}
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
                            icon={<IoIosCloseCircle size={"lg"} />}
                            size="sm"
                            position="absolute"
                            top="4px"
                            right="4px"
                            aria-label="Remove Image"
                            onClick={handleRemoveChange}
                            bg="white"
                            color="black"
                            borderRadius={"full"}
                            _hover={{ bg: "gray.100" }}
                        />
                    </Box>
                )}

                {/* File Upload Section */}

                <Text color={"#6D6D6D"} fontSize={"sm"} display={display}>
                    Add your documents here, and you can upload up to 5 files max
                </Text>
                <Flex
                    as="label"
                    align="center"
                    justify="center"
                    w="100%"
                    h="171px"
                    border="2px dashed #1849D6"
                    bg={isDragging ? "blue.50" : "#ffffff"}
                    color="orange.500"
                    my={4}
                    cursor="pointer"
                    borderRadius="lg"
                    display={display}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    flexDirection="column"
                >
                    <VStack pointerEvents="none">
                        <ImFolderUpload fontSize="20px" color="#3B67E9" />
                        {/* <Text fontSize="sm">{title}</Text> */}
                        <Text fontSize="xs" color="gray.400">
                            Drag your file(s) to start uploading
                        </Text>
                        {/* OR separator */}
                        <Flex align="center" w="100%" justify="center" flexDirection={"column"}>
                            <Box h="1px" bg="gray.300" flex="1" mx={2} />
                            <Text fontSize="xs" color="gray.500" whiteSpace="nowrap">
                                OR
                            </Text>
                            <Box h="1px" bg="gray.300" flex="1" mx={2} />
                            {/* Browse button */}
                            <Box>
                                <Box
                                    as="button"
                                    type="button"
                                    fontSize="sm"
                                    fontWeight="medium"
                                    color="#1849D6"
                                    border="1px solid #1849D6"
                                    px={4}
                                    py={1}
                                    borderRadius="md"
                                    backgroundColor="white"
                                    onClick={() => inputRef.current?.click()}
                                    _hover={{ backgroundColor: "#f0f4ff" }}
                                >
                                    Browse Files
                                </Box>
                            </Box>
                        </Flex>
                    </VStack>
                    <Input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        name={name}
                        onChange={handleInputChange}
                        display="none"
                    />
                </Flex>
                <Text color={"#6D6D6D"} fontSize={"sm"} display={display}>
                    Only support .jpg, .png and .svg and zip files
                </Text>
            </Flex>
        // </Box>
    );
};

export default InputAndDragAndDrop;
