import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  Icon,
  Input,
  Select,
  Stack,
  Tab,
  Table,
  TabList,
  Tabs,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useToast,
} from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { useEffect, useState } from "react";
import { DashboardSkeleton } from "../../../Skeletons/DashboardSkeleton";
import { Unauthorized } from "../../../components/Unauthorized";
import { FiSearch, FiUsers } from "react-icons/fi";
import { ImFilter } from "react-icons/im";
import { TbArrowsSort, TbSettings } from "react-icons/tb";
import { Link as RouterLink } from "react-router-dom";
import { Link } from "@chakra-ui/react";
import { GoChevronLeft, GoChevronRight, GoChevronUp } from "react-icons/go";

const Approved = () => {
  const tabOptions = ["Vehicle", "Driver", "Vendor"];
  const [tabValue, setTabValue] = useState("Vehicle");
  const toast = useToast();
  const [data, setData] = useState({});
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState();
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const standardOptions = [10, 20];
  const items = [
    {
      name: "Smith",
      type: "Individual",
      contact: "9876543210",
      fleetCount: 3,
      state: "Delhi",
    },
    {
      name: "Amit",
      type: "Organisation",
      contact: "9876543210",
      fleetCount: 4,
      state: "Bihar",
    },
    {
      name: "Rajesh",
      type: "Organisation",
      contact: "9876543210",
      fleetCount: 2,
      state: "UP",
    },
    {
      name: "Rohit",
      type: "Organisation",
      contact: "9876543210",
      fleetCount: 10,
      state: "MP",
    },
    {
      name: "Ravi",
      type: "Organisation",
      contact: "9876543210",
      fleetCount: 6,
      state: "Delhi",
    },
    {
      name: "Ramesh",
      type: "Individual",
      contact: "9876543210",
      fleetCount: 15,
      state: "Delhi",
    },
    {
      name: "Samay",
      type: "Individual",
      contact: "9876543210",
      fleetCount: 8,
      state: "Delhi",
    },
    {
      name: "Pratik",
      type: "Individual",
      contact: "9876543210",
      fleetCount: 10,
      state: "Delhi",
    },
    {
      name: "Raunak",
      type: "Individual",
      contact: "9876543210",
      fleetCount: 12,
      state: "Delhi",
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
      // let data = await getDashboardData();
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

  const handleTabsChange = (index) => {
    setTabValue(tabOptions[index]);
  };

  if (fetching) return <DashboardSkeleton />;

  if (error === "Unauthorized user") {
    return <Unauthorized />;
  }
  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <Flex justifyContent={"space-between"} alignItems={"center"} mb={0}>
        <BreadCrumbMaker
          items={[
            { link: "", title: "Management" },
            {
              link: "/management/approved",
              title: "Approved",
              on: true,
            },
          ]}
        />
      </Flex>
      <Box my="0">
        <Grid
          gridGap={6}
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, minmax(250px, 1fr))",
          }}
        >
          <GridItem key="pendingApplication">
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
                <Text fontSize="16px" color="#718EBF" fontWeight={400}>
                  Pending Applicaion
                </Text>
                <Text fontSize="25px" fontWeight={600} color={"#232323"}>
                  {50}
                </Text>
              </Flex>
            </Box>
          </GridItem>
          <GridItem key="approvedApplication">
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
                <Text fontSize="16px" color="#718EBF" fontWeight={400}>
                  Approved Applicaion
                </Text>
                <Text fontSize="25px" fontWeight={600} color={"#232323"}>
                  {120}
                </Text>
              </Flex>
            </Box>
          </GridItem>
          <GridItem key="rejectApplication">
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
                <Text fontSize="16px" color="#718EBF" fontWeight={400}>
                  Rejected Applicaion
                </Text>
                <Text fontSize="25px" fontWeight={600} color={"#232323"}>
                  {110}
                </Text>
              </Flex>
            </Box>
          </GridItem>
        </Grid>
      </Box>
      <Box maxW="md">
        <Tabs
          index={tabOptions.indexOf(tabValue)}
          onChange={handleTabsChange}
          variant="unstyled"
        >
          <TabList>
            {tabOptions.map((label) => (
              <Tab
                key={label}
                mx={1}
                px={4}
                py={2}
                borderWidth="1px"
                borderColor={tabValue === label ? "blue.500" : "gray.300"}
                borderRadius="md"
                bg={tabValue === label ? "#396AFF" : "#FFFFFF"}
                fontWeight={tabValue === label ? "bold" : "normal"}
              >
                <Text
                  fontSize="14px"
                  color={tabValue === label ? "#FFFFFF" : "#344054"}
                  fontWeight={400}
                >
                  {label}
                </Text>
              </Tab>
            ))}
          </TabList>
        </Tabs>
      </Box>
      <Flex
        justifyContent={"space-between"}
        flexDirection={{ base: "column", md: "row" }}
      >
        <Heading fontSize={"xl"} py={1} color={"#333B69"}>
          {`Pending ${tabValue} Applications`}
        </Heading>
        <Flex w="100%" maxW="600px" gap={3} justifyContent={"flex-end"}>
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
            <ImFilter color="#718EBF" fontSize="1rem" />
            <Text fontSize="sm" color="#718EBF">
              Filter
            </Text>
          </Flex>
          <Flex
            gap={2}
            alignItems="center"
            justifyContent="center"
            // border="1px"
            // borderColor="gray.200"
            w="100%"
            maxW="95px"
            bg="white"
            px={3}
            h="40px"
            borderRadius={"13"}
            cursor="pointer"
          >
            <Text fontSize="sm" color="#718EBF">
              Actions
            </Text>
            <GoChevronUp fontSize={"3rem"} />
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
            <TbSettings color="#718EBF" fontSize="1.3rem" />
          </Flex>
        </Flex>
      </Flex>
      <Box p={7} bg={"white"} overflowX={"auto"} borderRadius={"3xl"}>
        <Table size="sm" bg={"white"} fontSize={"small"}>
          <Thead>
            <Tr>
              <Th>S.No</Th>
              <Th>Name</Th>
              <Th>Type</Th>
              <Th>Contact</Th>
              <Th>Fleet Count</Th>
              <Th>State</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {items.map((item, index) => (
              <Tr key={item.id} color={"#232323"} fontSize={"16px"}>
                <Td>{index + 1}</Td>
                <Td>{item.name}</Td>
                <Td>{item.type}</Td>
                <Td>{item.contact}</Td>
                <Td>{item.fleetCount}</Td>
                <Td>{item.state}</Td>
                <Td py={4}>
                  <Link
                    as={RouterLink}
                    to={`/details/${item.id}`} // dynamic page route
                    color="#396AFF"
                    fontWeight={400}
                    _hover={{ textDecoration: "underline" }}
                  >
                    View Details
                  </Link>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
        <Flex justifyContent="space-between" alignItems="center" mt={4} gap={2}>
          <Flex align="center" gap={4} wrap="wrap" justify="center" mt={4}>
            <Text fontSize="sm" color={"#8B909A"}>
              Showing:
            </Text>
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
            <Text fontSize="sm" color={"#8B909A"}>
              {" "}
              of {data.length}
            </Text>
          </Flex>
          <Flex alignItems="center" mt={4} gap={2}>
            <Button
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              isDisabled={currentPage === 1}
            >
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
                    <Text color={i === currentPage ? "#FFFFFF" : "#8B909A"}>
                      {i}
                    </Text>
                  </Button>
                );
              }
              return pagesToShow;
            })()}
            <Button
              size="sm"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              isDisabled={currentPage === totalPages}
            >
              <GoChevronRight />
            </Button>
          </Flex>
        </Flex>
      </Box>
    </Stack>
  );
};

export default Approved;
