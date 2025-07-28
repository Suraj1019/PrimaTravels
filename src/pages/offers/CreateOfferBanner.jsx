import { useState } from "react";
import {
  Button,
  Box,
  Input,
  Text,
  VStack,
  Image,
  Center,
  Heading,
  useToast,
} from "@chakra-ui/react";
import { LuFileInput } from "react-icons/lu";
import { LuCloudUpload } from "react-icons/lu";
import { createANewAd } from "../../actions/ads.action";

const CreateOfferBanner = () => {
  const toast = useToast();
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (event) => {
    const selectedImage = event.target.files[0];
    setImage(selectedImage);
    setPreviewImage(URL.createObjectURL(selectedImage));
  };

  const handleUpload = async () => {
    if (image) {
      try {
        setLoading(true);
        let formdata = new FormData();
        formdata.append("bannerImage", image);
        await createANewAd(formdata);
        toast({
          title: "Success",
          description: "New offer ad created",
          status: "success",
          isClosable: true,
          duration: 5000,
        });
        setImage(null);
        setPreviewImage(null);
      } catch (error) {
        toast({
          title: "Error",
          description: error.message,
          status: "error",
          isClosable: true,
          duration: 5000,
        });
      }
      setLoading(false);
    } else {
      toast({
        title: "Error",
        description: "Please select an image to upload.",
        status: "error",
        isClosable: true,
        duration: 5000,
      });
    }
  };

  return (
    <Box p={4}>
      <Heading size="md" mb={4}>
        Publish Offers Banner
      </Heading>
      <VStack spacing={4} align="start">
        <Box position="relative">
          <Input
            type="file"
            accept="image/*"
            id="bannerImage"
            name="bannerImage"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
          <label htmlFor="bannerImage">
            <Button as="span">
              <LuFileInput />
              Image Input
            </Button>
          </label>
        </Box>
        {previewImage && (
          <Box border="2px" borderColor="gray.200" p={2} borderRadius="5">
            <Text>Ad Preview</Text>
            <Center>
              <Image
                src={previewImage}
                alt="Preview Banner"
                maxW="300px"
                maxH="300px"
              />
            </Center>
          </Box>
        )}
        <Button
          colorScheme="blue"
          onClick={handleUpload}
          isDisabled={!previewImage}
          isLoading={loading}
        >
          <LuCloudUpload /> Upload Banner
        </Button>
      </VStack>
    </Box>
  );
};

export default CreateOfferBanner;
