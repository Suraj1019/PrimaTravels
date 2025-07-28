import { useEffect, useState } from "react";
import {
  Grid,
  Stack,
  useToast,
  Heading,
  Box,
  Flex,
  Button,
  Text,
  Input,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Badge,
  MenuButton,
  Menu,
  MenuList,
  MenuItem,
  IconButton,
  GridItem,
  Icon,
  Select,
} from "@chakra-ui/react";
import { getDashboardData } from "../../actions/dashboard.action";
import { DashboardSkeleton } from "../../Skeletons/DashboardSkeleton";
import { DashboardTotalCount } from "../../components/DashboardTotalCount";
import { LuSettings2 } from "react-icons/lu";
import { FiMoreVertical, FiSearch, FiUsers } from "react-icons/fi";
import { CgAddR } from "react-icons/cg";
import { LuCar } from "react-icons/lu";
import { Unauthorized } from "../../components/Unauthorized";
// import { IoMdMore } from "react-icons/io";
import { Link } from "react-router-dom";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";
import { TbArrowsSort, TbSettings } from "react-icons/tb";
import { ImFilter } from "react-icons/im";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

const Leads = () => {
  const toast = useToast();
  const [data, setData] = useState({});
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState();
     const [itemsPerPage, setItemsPerPage] = useState(10);
    const standardOptions = [10, 20];
  const items = [
    {
      id: 1,
      name: "Cameron Williamson",
      mobileNo: "5698569856",
      date: "01/01/2024",
      price: "₹562",
      pickUp: "XYZ",
      destination: "2972 Westheimer Rd",
      car: "Sedan",
      status: "Ongoing",
      statusColor: "blue",
    },
    {
      id: 2,
      name: "Cameron Williamson",
      mobileNo: "5698569856",
      date: "01/01/2024",
      price: "₹562",
      pickUp: "XYZ",
      destination: "2972 Westheimer Rd",
      car: "Sedan",
      status: "Complete",
      statusColor: "green",
    },
    {
      id: 3,
      name: "Cameron Williamson",
      mobileNo: "5698569856",
      date: "01/01/2024",
      price: "₹562",
      pickUp: "XYZ",
      destination: "2972 Westheimer Rd",
      car: "Sedan",
      status: "Pending",
      statusColor: "yellow",
    },
    {
      id: 4,
      name: "laofren ishsta",
      mobileNo: "5698569856",
      date: "01/01/2024",
      price: "₹562",
      pickUp: "XYZ",
      destination: "2972 Westheimer Rd",
      car: "Sedan",
      status: "Pending",
      statusColor: "yellow",
    },
  ];
    const perPageOptions = (() => {
    // If no data yet, show all standard options
    if (data.length === 0) return standardOptions;
  
    // If items.length less than smallest standard option
    if (data.length < standardOptions[0]) return [data.length];
  
    // Otherwise, show all options <= items.length
    const filtered = standardOptions.filter((num) => num <= data.length);
  
    // If current itemsPerPage is greater than items.length and not in filtered, add it
    if (itemsPerPage > data.length && !filtered.includes(itemsPerPage)) {
      filtered.push(itemsPerPage);
      filtered.sort((a, b) => a - b);
    }
  
    return filtered;
  })();
  const [currentPage, setCurrentPage] = useState(1);
  // const itemsPerPage = 3; // Number of items per page

  // Calculate indexes for pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);
  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const endIndex = startIndex + itemsPerPage;
  // const currentItems = items.slice(startIndex, endIndex);
   const handleSearch = () => {
    setCurrentPage(1);
    loadData();
  };

  let loadData = async () => {
    setFetching(true);
    try {
      let data = await getDashboardData();
      setData(items);
    } catch (error) {
      setError(error.message);
      toast({
        title: "Failed to fetch data!",
        description: error.message,
        status: "error",
        duration: 9000,
      });
    }
    setFetching(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (fetching) return <DashboardSkeleton />;

  if (error === "Unauthorized user") {
    return <Unauthorized />;
  }

  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <Flex justifyContent={"space-between"} alignItems={"center"} mb={0}>
        <BreadCrumbMaker
          items={[
            { link: "bookings", title: "Bookings" },
          ]}
        />
        <Button
          as={Link}
          to={"/bookings/lead/search"}
          size={"sm"}
          borderRadius={5}
          px={10}
          fontWeight={0}
          py={5}
        >
          <Flex gap={1} alignItems={"center"}>
            {" "}
            <CgAddR /> <Text>Add Booking</Text>
          </Flex>
        </Button>
      </Flex>
      <Box my="0">
        <Grid
          gridGap={6}
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(4, minmax(250px, 1fr))",
          }}
        >
          {/* <DashboardTotalCount
            count={data?.upcomingLeads}
            text={"Upcoming"}
            Icon={FiUsers}
            color={"#00000"}
            IconColor={"#04911a"}
            imageSrc={"/icons/upcoming.png"}
            borderColor={"#93E561"}
          />

          <DashboardTotalCount
            count={data?.confirmLeads}
            text={"Confirm"}
            Icon={LuCar}
            color={"#00000"}
            IconColor={"#04b0ff"}
            imageSrc={"/Assets/confirm.svg"}
            borderColor={"#39CBEB"}
          />

          <DashboardTotalCount
            count={data?.rideCount}
            text={"Ongoing"}
            Icon={LuCar}
            color={"#00000"}
            IconColor={"#04b0ff"}
            imageSrc={"/icons/ongoing.png"}
            borderColor={"#FF894E"}
          />

          <DashboardTotalCount
            count={data?.rideCount}
            text={"Completed"}
            Icon={LuCar}
            color={"#00000"}
            IconColor={"#04b0ff"}
            imageSrc={"/icons/completed.png"}
            borderColor={"#27C13F"}
          /> */}
          <GridItem key="Upcoming">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#FFF5D9"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={FiUsers} boxSize={6} color={"#FFBB38"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">Upcoming</Text>
                <Text fontSize="25px" >{data?.upcomingLeads || 0}</Text>
              </Flex>

            </Box>
          </GridItem>
          <GridItem key="Confirm">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#E7EDFF"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={LuCar} boxSize={6} color={"#396AFF"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">Confirm</Text>
                <Text fontSize="25px" >{data?.confirmLeads || 0}</Text>
              </Flex>

            </Box>
          </GridItem>
          <GridItem key="Ongoing">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#FFE0EB"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={LuCar} boxSize={6} color={"#FF82AC"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">Ongoing</Text>
                <Text fontSize="25px" >{data?.rideCount || 0}</Text>
              </Flex>

            </Box>
          </GridItem>
          <GridItem key="Completed">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#DCFAF8"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={LuCar} boxSize={6} color={"#16DBCC"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">Completed</Text>
                <Text fontSize="25px" >{data?.rideCount || 0}</Text>
              </Flex>

            </Box>
          </GridItem>
        </Grid>
      </Box>
      {/* below table */}
      <Flex
        justifyContent={"space-between"}
        flexDirection={{ base: "column", md: "row" }}
      >
        <Heading fontSize={"xl"} py={1} color={"#333B69"}>
          Bookings List
        </Heading>
        <Flex w="100%" maxW="600px" gap={3} justifyContent={"flex-end"} >
          <Flex
            gap={0}
            alignItems="center"
            // border="1px"
            // borderColor="gray.200"
            w="100%"
            maxW="300px"
            bg="white"
            px={3}
            h="40px"
            borderRadius={"13"}
          >
            <FiSearch color="#718EBF" fontSize="1rem" />
            <Input
              placeholder="Search for something"
              border="none"
              // onChange={(e) => setQuery(e.target.value)}
              _focus={{ outline: "none", boxShadow: "none" }}
              fontSize="sm"
              h="full"
              _placeholder={"#718EBF"}
            />
            {/* <Button borderRadius={0} size={"sm"} onClick={handleSearch}>
                      <Flex gap={1} alignItems="center" px={1}>
                        <LuSettings2 /> <Text>Filters</Text>
                      </Flex>
                    </Button> */}
          </Flex>
          <Flex
            gap={2}
            alignItems="center"
            justifyContent="center"
            // border="1px"
            // borderColor="gray.200"
            w="100%"
            maxW="91px"
            bg="white"
            px={3}
            h="40px"
            borderRadius={"13"}
            cursor="pointer"
          >
            <TbArrowsSort color="#718EBF" fontSize="1rem" />
            <Text fontSize="sm" color="#718EBF">
              Sort
            </Text>
          </Flex>
          <Flex
            gap={2}
            alignItems="center"
            justifyContent="center"
            // border="1px"
            // borderColor="gray.200"
            w="100%"
            maxW="91px"
            bg="white"
            px={3}
            h="40px"
            borderRadius={"13"}
            cursor="pointer"
          >
            <ImFilter color="#718EBF" fontSize="1rem" />
            <Text fontSize="sm" color="#718EBF" >
              Filter
            </Text>
          </Flex>
          <Flex
            // gap={2}
            alignItems="center"
            justifyContent="center"
            // border="1px"
            // borderColor="gray.200"
            w="100%"
            maxW="40px"
            bg="white"
            // px={3}
            h="40px"
            borderRadius="full"
            cursor="pointer"
          >
            <TbSettings color="#718EBF" fontSize='1.3rem' />
          </Flex>
        </Flex>
        {/* <Flex gap={2} alignItems="center">
          <Input
            placeholder="Search"
            bg={"white"}
            borderRadius={0}
            size={"sm"}
          />
          <Button borderRadius={0} size={"sm"}>
            <Flex gap={1} alignItems="center" px={1}>
              <LuSettings2 /> <Text>Filters</Text>
            </Flex>
          </Button>
        </Flex> */}
      </Flex>
      <Box p={7} bg={"white"} overflowX={"auto"} borderRadius={"3xl"}>

        <Table size="sm" bg={"white"} fontSize={"small"}>
          <Thead>
            <Tr>
              <Th>S.No</Th>
              <Th>Name</Th>
              <Th>Mobile No.</Th>
              <Th>Date</Th>
              <Th>Price</Th>
              <Th>Pick Up</Th>
              <Th>Destination</Th>
              <Th>Car</Th>
              <Th>Status</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {items.map((item, index) => (
              <Tr key={item.id}>
                <Td>{index + 1}</Td>
                <Td>{item.name}</Td>
                <Td>{item.mobileNo}</Td>
                <Td>{item.date}</Td>
                <Td>{item.price}</Td>
                <Td>{item.pickUp}</Td>
                <Td>{item.destination}</Td>
                <Td>{item.car}</Td>
                <Td>
                  <Badge
                    colorScheme={item.statusColor}
                    px={3}
                    py={1}
                    rounded="lg"
                  >
                    {item.status}
                  </Badge>
                </Td>
                <Td>
                  <Menu>
                    <MenuButton
                      as={IconButton}
                      icon={<FiMoreVertical />}
                      variant="ghost"
                      size="sm"
                    />
                    <MenuList>
                      <MenuItem>View</MenuItem>
                      <MenuItem>Edit</MenuItem>
                      <MenuItem>Delete</MenuItem>
                    </MenuList>
                  </Menu>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
        <Flex justifyContent="space-between" alignItems="center" mt={4} gap={2}>
          <Flex align="center" gap={4} wrap="wrap" justify="center" mt={4}>
            <Text fontSize="sm" color={"#8B909A"}>Showing:</Text>
            <Select
              size="sm"
              width="fit-content"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {perPageOptions.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </Select>
            <Text fontSize="sm" color={"#8B909A"}> of {data.length}</Text>
          </Flex>
          <Flex alignItems="center" mt={4} gap={2}>
            <Button size="sm" onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} isDisabled={currentPage === 1}>
              <GoChevronLeft />
            </Button>
            {(() => {
              let startPage = 1;
              let endPage = totalPages;

              if (totalPages > 5) {
                if (currentPage <= 3) {
                  startPage = 1;
                  endPage = 5;
                } else if (currentPage >= totalPages - 2) {
                  startPage = totalPages - 4;
                  endPage = totalPages;
                } else {
                  startPage = currentPage - 2;
                  endPage = currentPage + 2;
                }
              }

              const pagesToShow = [];
              for (let i = startPage; i <= endPage; i++) {
                pagesToShow.push(
                  <Button
                    key={i}
                    size="sm"
                    variant={i === currentPage ? "solid" : ""}
                    colorScheme={i === currentPage ? "#0F60FF" : ""}
                    bgColor={i === currentPage ? "#0F60FF" : "#F1F2F6"}
                    onClick={() => setCurrentPage(i)}
                  >
                    <Text color={i === currentPage ? "#FFFFFF" : "#8B909A"}>{i}</Text>
                  </Button>
                );
              }
              return pagesToShow;
            })()}
            <Button size="sm" onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} isDisabled={currentPage === totalPages}>
              <GoChevronRight />
            </Button>
          </Flex>
        </Flex>
        {/* <Flex justifyContent="center" alignItems="center" mt={4} gap={2}>
          <Button
            size="sm"
            colorScheme="blue"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            isDisabled={currentPage === 1}
          >
            Previous
          </Button>
          <Flex>
            Page {currentPage} of {totalPages}
          </Flex>
          <Button
            size="sm"
            colorScheme="blue"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            isDisabled={currentPage === totalPages}
          >
            Next
          </Button>
        </Flex> */}
      </Box>
    </Stack>
  );
};

export default Leads;
