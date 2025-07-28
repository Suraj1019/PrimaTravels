import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Text,
  Image,
  VStack,
  Badge,
  useToast,
  Menu,
  MenuButton,
  MenuList,
} from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { FiMoreVertical } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  deleteAVehicleSegment,
  fetchAllVehiclesList,
} from "../../../actions/management.action";
import { LogoutAlertDialog } from "../../../components/LogoutAlertDialog";
import { Loading } from "../../../components/Loading";

const Vehicles = () => {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [vehicleSegments, setVehicleSegments] = useState(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const onCloseAlert = () => setIsAlertOpen(false);
  const onOpenAlert = () => setIsAlertOpen(true);

  const getVehiclesItem = async () => {
    try {
      let res = await fetchAllVehiclesList();
      setVehicleSegments(res.data);
    } catch (error) {
      console.log(error);
      toast({
        title: "Error",
        description: "Something went wrong",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteASegment = async (id) => {
    try {
      if (!id) {
        return;
      }
      await deleteAVehicleSegment(id);
      toast({
        title: "Success",
        description: "Vehicle Segment deleted successfully",
        status: "success",
        duration: 5000,
      });
      getVehiclesItem();
    } catch {
      toast({
        title: "Error",
        description: "Unable to delete Vehicle Segment",
        status: "error",
      });
    }
  };

  useEffect(() => {
    getVehiclesItem();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <Box px={4} py={6}>
      <Flex
        justifyContent={{ base: "center", md: "space-between" }}
        alignItems={{ base: "flex-start", md: "center" }}
        mb={6}
        flexDir={{ base: "column", md: "row" }}
      >
        <BreadCrumbMaker
          items={[
            // { link: "/", title: "Dashboard" },
            { link: "/management", title: "Management" },
            { link: "/management/vehicles", title: "Vehicles", on: true },
          ]}
        />

        <Button
          as={Link}
          to={"/management/vehicles/create"}
          colorScheme="blue"
          size="sm"
          borderRadius={5}
          px={10}
          fontWeight={0}
          py={5}
        >
          Add Vehicle Segment
        </Button>
      </Flex>

      {/* Content Section */}
      <Box p={4} bg={"white"} overflowX={"auto"} borderRadius={"lg"}>
        <Grid gap={4}>
          {vehicleSegments?.map((pkg) => (
            <Box
              key={pkg?._id}
              border="2px"
              borderColor="gray.200"
              p={4}
              shadow="sm"
              bg={"white"}
              borderRadius={"lg"}
            >
              <Flex
                alignItems="center"
                justifyContent="space-between"
                borderBottomWidth={{ base: "0", md: "2px" }}
                borderBottomColor={{ base: "transparent", md: "gray.200" }}
              >
                <Flex
                  gap={4}
                  flexDirection={{ base: "column", md: "row" }}
                  mb={4}
                  alignItems={{ base: "stretch", md: "center" }}
                >
                  <Image
                    src={
                      pkg?.images?.length > 0
                        ? pkg?.images?.[0]
                        : "/images.png"//"https://placehold.co/150x100?text=Car+Image"
                    }
                    alt={pkg?.model}
                    w="150px"
                    h="100px"
                    rounded="md"
                  />
                  <VStack alignItems={"stretch"}>
                    <Heading fontSize="lg" mb={1} color={"#1A202C"}>
                      {pkg?.segmentName}
                    </Heading>
                    <Flex
                      justifyContent={"space-between"}
                      alignItems={"center"}
                      gap={3}
                    >
                      <Badge variant="subtle" colorScheme="orange" size={"sm"}>
                        {pkg?.vehicleTypes || "Economy"}
                      </Badge>
                      <Flex justifyContent={"center"} alignItems={"center"}>
                        <FaRegUser/>
                        <Text fontSize={"md"} px={2}>
                          {pkg?.passengerCapacity} Seats
                        </Text>
                      </Flex>
                    </Flex>
                  </VStack>
                </Flex>

                {/* Action Button */}
                <Menu>
                  <MenuButton
                    as={Button}
                    aria-label="More Options"
                    variant="ghost"
                    size="sm"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    p={2}
                  >
                    <FiMoreVertical />
                  </MenuButton>
                  <MenuList
                    minW="150px"
                    p={2}
                    gap={2}
                    borderRadius={0}
                    boxShadow={"lg"}
                  >
                    <Link
                      to={`/management/vehicles/edit/${pkg?._id}`}
                      style={{ textDecoration: "none" }}
                    >
                      <Box
                        _hover={{
                          bg: "gray.100",
                          color: "blue.500",
                          cursor: "pointer",
                        }}
                        p={2}
                        borderRadius={0}
                        transition="background-color 0.2s ease"
                      >
                        Edit
                      </Box>
                    </Link>
                    <Box
                      _hover={{
                        bg: "gray.100",
                        color: "red.500",
                        cursor: "pointer",
                      }}
                      p={2}
                      borderRadius={0}
                      transition="background-color 0.2s ease"
                    >
                      <LogoutAlertDialog
                        isOpen={isAlertOpen}
                        onOpen={onOpenAlert}
                        callback={() => deleteASegment(pkg?._id)}
                        onClose={onCloseAlert}
                        title={"Delete"}
                        heading={"Do you want to delete this vehicle segment?"}
                        buttonViewContent={<Text>Delete</Text>}
                      />
                    </Box>
                  </MenuList>
                </Menu>
              </Flex>

              <Flex flexWrap={"wrap"} gap={4}>
                <Box fontSize={"small"} p={2}>
                  <Text fontWeight={"bold"} mb={3} fontSize="md" color={"#1A202C"}>
                    Features
                  </Text>
                  {pkg?.amenities?.map((feat, index) => (
                    <p key={index} fontSize="sm" color={"#1A202C"}>- {feat}</p>
                  ))}
                </Box>
                <Box fontSize={"small"} p={2}>
                  <Text fontWeight={"bold"} mb={3} fontSize="md" color={"#1A202C"}>
                    Fuels
                  </Text>
                  {pkg?.fuelTypes?.map((fuel, index) => (
                    <p key={index} fontSize="sm" color={"#1A202C"}>- {fuel}</p>
                  ))}
                </Box>
                <Box fontSize={"small"} p={2}>
                  <Text fontWeight={"bold"} mb={3} fontSize="md" color={"#1A202C"}>
                    Status
                  </Text>
                  - {pkg?.status || "unknown"}
                </Box>
              </Flex>
            </Box>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Vehicles;
