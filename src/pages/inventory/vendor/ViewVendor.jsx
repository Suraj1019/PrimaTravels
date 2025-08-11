import {
  Box,
  Card,
  CardBody,
  Divider,
  Flex,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
// import { ViewIcon } from "@chakra-ui/icons";

const ViewVendor = () => {
  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <Flex justifyContent={"space-between"} alignItems={"center"}>
        <BreadCrumbMaker
          items={[
            { link: "", title: "Inventory" },
            { link: "/inventory/vendor", title: "Vendor" },
            {
              link: "/inventory/vendor/view",
              title: "View",
              on: true,
            },
          ]}
        />
      </Flex>
      <Box borderRadius="md" borderWidth="1px" p={6} boxShadow="md" bg="white">
        <Text fontSize="xl" fontWeight="bold" mb={4}>
          Vendor Information
        </Text>

        <SimpleGrid columns={[1, 2, 3]} spacing={4} mb={6}>
          <VStack align="start">
            <Text fontWeight="semibold">Vendor Name</Text>
            <Text>SUV</Text>
          </VStack>
          <VStack align="start">
            <Text fontWeight="semibold">Mobile Number</Text>
            <Text>Toyata Innova Crysta</Text>
          </VStack>
          <VStack align="start">
            <Text fontWeight="semibold">Whatsapp Number</Text>
            <Text>Toyota</Text>
          </VStack>
          <VStack align="start">
            <Text fontWeight="semibold">Vendor Email</Text>
            <Text>2002</Text>
          </VStack>
          <VStack align="start">
            <Text fontWeight="semibold">KYC Information</Text>
            <Text>Individual</Text>
          </VStack>
          <VStack align="start">
            <Text fontWeight="semibold">Adhar Number</Text>
            <Text>15454521245</Text>
          </VStack>
          <VStack align="start">
            <Text fontWeight="semibold">Pan Number</Text>
            <Text>HJ41522522</Text>
          </VStack>
        </SimpleGrid>

        <Divider mb={4} />

        <SimpleGrid columns={[1, null, 3]} spacing={4}>
          {[
            {
              label: "Adhar Card Front Image",
              filename: "Adhar_Front.jpg",
            },
            {
              label: "Adhar Card Back Image",
              filename: "Adhar_Back.jpg",
            },
            {
              label: "Pancard Image",
              filename: "Pancard_Front.jpg",
            },
          ].map((item, index) => (
            <Card key={index} borderRadius="md" borderWidth="1px">
              <CardBody>
                <Text fontWeight="semibold" mb={2}>
                  {item.label}
                </Text>
                <HStack justify="space-between">
                  <Text fontSize="sm" color="gray.500">
                    {item.filename}
                  </Text>
                  {/* <IconButton
                    icon={<ViewIcon />}
                    variant="ghost"
                    size="sm"
                    aria-label="View"
                  /> */}
                </HStack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Box>
    </Stack>
  );
};

export default ViewVendor;
