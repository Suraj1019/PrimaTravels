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
  Image,
  Select,
} from "@chakra-ui/react";
import { DashboardSkeleton } from "../../../Skeletons/DashboardSkeleton";
import { DashboardTotalCount } from "../../../components/DashboardTotalCount";
import { LuSettings2 } from "react-icons/lu";
import { FiMoreVertical, FiSearch, FiUsers } from "react-icons/fi";
import { CgAddR } from "react-icons/cg";
import { LuCar } from "react-icons/lu";
import { Unauthorized } from "../../../components/Unauthorized";
import { IoBicycle, IoBicycleOutline } from "react-icons/io5";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { Link } from "react-router-dom";
import { getFleetsList } from "../../../actions/inventory/fleet.action";
import { FaSackDollar } from "react-icons/fa6";
import { FaHandHoldingUsd } from "react-icons/fa";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { ImFilter } from "react-icons/im";
import { TbArrowsSort, TbSettings } from "react-icons/tb";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

const Fleets = () => {
  const toast = useToast();
  const [data, setData] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState();
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const standardOptions = [10, 20];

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

  const operationalStatusMap = {
    0: "In Review",
    1: "Active",
    2: "Inactive",
    3: "Blacklisted",
  };

  const operationalStatusColorMap = {
    0: "gray",
    1: "green",
    2: "red",
    3: "black",
  };

  const administrativeStatusMap = {
    0: "Available",
    1: "On Duty",
    2: "Under Maintenance",
    3: "Out Of Service",
  };

  const administrativeStatusColorMap = {
    0: "blue",
    1: "green",
    2: "orange",
    3: "red",
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");

  // Calculate indexes for pagination
  const [totalPages, setTotalPages] = useState(1);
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
      let { data, totalPages } = await getFleetsList(currentPage, 10, query);
      let final = data.map((value) => {
        return {
          id: value?._id,
          carNumber: value?.documents?.registrationNumber,
          model: value?.model,
          manufacturer: value?.manufacturer,
          category: value?.vehicle?.segmentName,
          operationalStatus: value?.status?.operationalStatus,
          administrativeStatus: value?.status?.administrativeStatus,
        };
      });
      setData(final);
      setTotalPages(totalPages);
    } catch (error) {
      setError(error.message);
      console.log(error);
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
      <Flex justifyContent={"space-between"} alignItems={"center"}>
        <BreadCrumbMaker
          items={[
            { link: "", title: "Inventory" },
            {
              link: "/inventory/fleet",
              title: "Fleets",
              on: true,
            },
          ]}
        />
        <Button
          to="/inventory/fleet/add"
          as={Link}
          colorScheme="blue"
          size="sm"
          borderRadius={5}
          px={10}
          fontWeight={0}
          py={5}
        >
          <Flex gap={1} alignItems={"center"}>
            <CgAddR /> <Text>Add Fleet</Text>
          </Flex>
        </Button>
      </Flex>
      <Box>
        <Grid
          gridGap={6}
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, minmax(250px, 1fr))",
          }}
        >
          {/* <DashboardTotalCount
            count={data?.onDutyFleet}
            text={"Fleet On Duty"}
            Icon={IoBicycleOutline}
            color={"#00000"}
            IconColor={"#ff7d04"}
            imageSrc={"/Assets/Fleet On duty.svg"}
            borderColor={"#F374FF"}
          /> */}
          <GridItem key="onDutyFleet">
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
                <Icon as={FaSackDollar} boxSize={6} color={"#FFBB38"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">
                  Fleet On Duty
                </Text>
                <Text fontSize="25px">{data?.onDutyFleet || 0}</Text>
              </Flex>
            </Box>
          </GridItem>
          <GridItem key="IdleFleet">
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
                <Icon as={FaHandHoldingUsd} boxSize={6} color={"#396AFF"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">
                  Idle Fleet
                </Text>
                <Text fontSize="25px">{data?.idleFleet || 0}</Text>
              </Flex>
            </Box>
          </GridItem>
          <GridItem key="MyFleets">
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
                <Icon as={FaFileInvoiceDollar} boxSize={6} color={"#FF82AC"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">
                  My Fleets
                </Text>
                <Text fontSize="25px">{data?.idleFleet || 0}</Text>
              </Flex>
            </Box>
          </GridItem>
          {/* <DashboardTotalCount
            count={data?.idleFleet}
            text={"Idle Fleet"}
            Icon={FiUsers}
            color={"#00000"}
            IconColor={"#04911a"}
            imageSrc={"/Assets/Idle Fleet.svg"}
            borderColor={"#FF6E30"}
          /> */}

          {/* <DashboardTotalCount
            count={data?.myFleets}
            text={"My Fleets"}
            Icon={LuCar}
            color={"#00000"}
            IconColor={"#04b0ff"}
            imageSrc={"/Assets/My Fleet.svg"}
            borderColor={"#84AD10"}
          /> */}
        </Grid>
      </Box>
      {/* below table */}
      <Flex
        justifyContent={"space-between"}
        flexDirection={{ base: "column", md: "row" }}
      >
        <Heading fontSize={"xl"} py={2} color={"#333B69"}>
          Fleet List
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
              onChange={(e) => setQuery(e.target.value)}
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
            <Text fontSize="sm" color="#718EBF">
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
            <TbSettings color="#718EBF" fontSize="1.3rem" />
          </Flex>
        </Flex>
      </Flex>
      <Box p={7} bg={"white"} overflowX={"auto"} borderRadius={"3xl"}>
        <Table size="sm" bg={"white"} fontSize={"small"}>
          <Thead>
            <Tr>
              <Th color={"#718EBF"}>S.No</Th>
              <Th color={"#718EBF"}>Reg No</Th>
              <Th color={"#718EBF"}>Model</Th>
              <Th color={"#718EBF"}>Manufacturer</Th>
              <Th color={"#718EBF"}>Segment</Th>
              <Th color={"#718EBF"}>Oper. Status</Th>
              <Th color={"#718EBF"}>Admi. Status</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data?.length > 0 &&
              data?.map((item, index) => (
                <Tr key={item?.id}>
                  <Td>{index + 1}</Td>
                  <Td>{item?.carNumber}</Td>
                  <Td>{item?.model}</Td>
                  <Td>{item?.manufacturer}</Td>
                  <Td>{item?.category}</Td>
                  <Td>
                    <Badge
                      colorScheme={
                        operationalStatusColorMap?.[item?.operationalStatus]
                      }
                      px={3}
                      py={1}
                      rounded="lg"
                    >
                      {operationalStatusMap?.[item?.operationalStatus]}
                    </Badge>
                  </Td>
                  <Td>
                    <Badge
                      colorScheme={
                        administrativeStatusColorMap?.[
                          item?.administrativeStatus
                        ]
                      }
                      px={3}
                      py={1}
                      rounded="lg"
                    >
                      {administrativeStatusMap?.[item?.administrativeStatus]}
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
                      <MenuList borderRadius={0}>
                        <MenuItem
                          as={Link}
                          to={`/inventory/fleet/edit/${item.id}`}
                          borderRadius={0}
                        >
                          Edit
                        </MenuItem>
                        <MenuItem
                          as={Link}
                          to={`/inventory/fleet/view/${item.id}`}
                          borderRadius={0}
                        >
                          View
                        </MenuItem>
                        {/* <MenuItem>Delete</MenuItem> */}
                      </MenuList>
                    </Menu>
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

export default Fleets;
