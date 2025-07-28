import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Input,
  Text,
  Image,
  useToast,
  Menu,
  MenuButton,
  MenuList,
  Select,
  Stack,
  FormLabel,
} from "@chakra-ui/react";
import { FiSearch, FiFilter, FiMoreVertical } from "react-icons/fi";
import { Link } from "react-router-dom";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import {
  deleteOnePackage,
  fetchAllPackages,
} from "../../../actions/management.action";
import { LogoutAlertDialog } from "../../../components/LogoutAlertDialog";
import { TbArrowsSort, TbSettings } from "react-icons/tb";
import { ImFilter } from "react-icons/im";

const ViewPackages = () => {
  const toast = useToast();
  const [idx, setId] = useState(null);
  const [packages, setPackages] = useState(null);
  const [category, setCategory] = useState("");
  const [packageType, setPackageType] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [limit] = useState(10);
  const [isAlertOpenFor, setIsAlertOpenFor] = useState(false);
  const [isFiltersBoxOpen, setIsFiltersBoxOpen] = useState(false);
  const onCloseAlert = () => setIsAlertOpenFor(false);
  const onOpenAlert = () => setIsAlertOpenFor(true);
  const onCloseFilters = () => setIsFiltersBoxOpen(false);
  const onOpenFilters = () => setIsFiltersBoxOpen(true);

  const getPackages = async (search, category, packageType, page, limit) => {
    try {
      let res = await fetchAllPackages(
        search,
        category,
        packageType,
        page,
        limit
      );
      setPackages(res?.data);
      setTotalPage(res?.pagination?.totalPages);
    } catch (error) {
      console.log(error);
      toast({
        title: "Error",
        description: "Something went wrong",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const nextPage = () => {
    if (currentPage >= totalPage) {
      return;
    } else {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage === 1) {
      return;
    } else {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleDelete = async () => {
    try {
      if (!idx) {
        return;
      }
      await deleteOnePackage(idx);
      toast({
        title: "Success",
        description: "Vehicle Segment deleted successfully",
        status: "success",
        duration: 5000,
      });
      getPackages(search, category, packageType, currentPage, limit);
    } catch {
      toast({
        title: "Error",
        description: "Unable to delete Vehicle Segment",
        status: "error",
      });
    }
  };

  useEffect(() => {
    getPackages(search, category, packageType, currentPage, limit);
  }, [currentPage, category, limit, packageType]);

  useEffect(() => {
    const timer = setTimeout(() => {
      getPackages(search, category, packageType, currentPage, limit);
    }, 1000);

    return () => clearTimeout(timer);
  }, [search]);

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
            { link: "/management/packages", title: "Packages", on: true },
          ]}
        />

        <Button
          as={Link}
          to={"/management/packages/create"}
          colorScheme="blue"
          size="sm"
 borderRadius={5}
          px={10}
          fontWeight={0}
          py={5}
        >
          Create Package
        </Button>
      </Flex>

      {/* Content Section */}
      <Box px={6} py={8} borderRadius={"2xl"} bg={"white"} my={"2rem"}  overflowX={"auto"}>
        <Flex
          flexDir={{ base: "column", md: "row" }}
          justifyContent={{ base: "center", md: "space-between" }}
          alignItems={{ base: "flex-start", md: "center" }}
          mb={6}
        >
          <Heading  fontSize="lg" mb={1} color={"#1A202C"}>
            Popular Packages
          </Heading>
          {/* Search and Filters */}
          <Flex w="100%" maxW="600px" gap={3} justifyContent={"flex-end"} >
                    <Flex
                    gap={0}
                    alignItems="center"
                    // border="1px"
                    // borderColor="gray.200"
                    w="100%"
                    maxW="300px"
                    bg={"gray.200"}
                    px={3}
                    h="40px"
                    borderRadius={"13"}
                  >
                    <FiSearch color="#718EBF" fontSize="1rem"/>
                    <Input
                      placeholder="Search for something"
                      border="none"
                      onChange={(e) => setQuery(e.target.value)}
                      _focus={{ outline: "none", boxShadow: "none" }}
                      fontSize="sm"
                      h="full"
                      _placeholder={"#718EBF"}
                    />
                    </Flex>
                     <Flex
                    gap={2}
                    alignItems="center"
                    justifyContent="center"
                    // border="1px"
                    // borderColor="gray.200"
                    w="100%"
                    maxW="91px"
                    bg={"gray.200"}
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
                    bg={"gray.200"}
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
                   bg={"gray.200"}
                    // px={3}
                    h="40px"
                    borderRadius="full"
                    cursor="pointer"
                  >
                    <TbSettings  color="#718EBF" fontSize='1.3rem'/>
                  </Flex>
                  </Flex>
          {/* <Flex gap={4} mb={4} alignItems="center"> */}
            {/* <Flex
              gap={2}
              alignItems="center"
              border="1px"
              borderColor="gray.200"
              w="100%"
              maxW="400px"
              bg="white"
              px={3}
              h="40px"
            >
              <FiSearch color="gray.500" />
              <Input
                placeholder="Search"
                border="none"
                onChange={(e) => setSearch(e.target.value)}
                _focus={{ outline: "none", boxShadow: "none" }}
                fontSize="sm"
                h="full"
              />
            </Flex> */}

            {/* Filter Button */}
            {/* <Button
              leftIcon={<FiFilter />}
              variant="outline"
              size="sm"
              bg="white"
              border="1px"
              borderColor="gray.200"
              h="40px"
              fontSize="sm"
              borderRadius={0}
              onClick={onOpenFilters}
            >
              <LogoutAlertDialog
                isOpen={isFiltersBoxOpen}
                onOpen={onOpenFilters}
                callback={() => console.log("going to filter")}
                onClose={onCloseFilters}
                title={"View"}
                heading={
                  <Stack gap={3}>
                    <Box>
                      <FormLabel htmlFor="category-select">Category</FormLabel>
                      <Select
                        id="category-select"
                        placeholder="Select Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option value="adventure">Adventure</option>
                        <option value="family">Family</option>
                        <option value="honeymoon">Honeymoon</option>
                        <option value="luxury">Luxury</option>
                        <option value="budget">Budget</option>
                      </Select>
                    </Box>
                    <Box>
                      <FormLabel htmlFor="package-type-select">
                        Package Type
                      </FormLabel>
                      <Select
                        id="package-type-select"
                        placeholder="Select Package Type"
                        value={packageType}
                        onChange={(e) => setPackageType(e.target.value)}
                      >
                        <option value="tour">Tour</option>
                        <option value="sightseeing">Sightseeing</option>
                        <option value="roundTrip">Round Trip</option>
                        <option value="oneWay">One-Way</option>
                      </Select>
                    </Box>
                  </Stack>
                }
                buttonViewContent={<Text>Filters</Text>}
              />
            </Button>
          </Flex> */}
        </Flex>
        <Grid gap={4}>
          {packages?.map((pkg) => (
            <Box
              key={pkg?._id}
              border="2px"
              borderColor="gray.200"
              p={4}
              shadow="sm"
              bg={"white"}
              borderRadius={"lg"}
            >
              <Flex alignItems="center" justifyContent="space-between">
                <Flex
                  gap={4}
                  flexDirection={{ base: "column", md: "row" }}
                  mb={4}
                  alignItems={{ base: "stretch", md: "center" }}
                >
                  <Image
                    src={pkg?.image}
                    alt={pkg?.packageTitle}
                    w="100px"
                    h="50px"
                    rounded="md"
                  />
                  <Flex
                    flexDir={{ base: "column", md: "row" }}
                    gap={{ base: 1, md: 2 }}
                  >
                    <Heading fontSize="md" mb={1}>
                      {pkg?.packageTitle} {pkg?._id}
                    </Heading>
                    <Text fontSize="sm" color="gray.500">
                      ({pkg?.uniqueCode})
                    </Text>
                  </Flex>
                </Flex>

                {/* Action Button */}
                <Menu key={pkg._id}>
                  <MenuButton
                    as={Button}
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
                      to={`/management/packages/edit/${pkg?._id}`}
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
                      onClick={() => setId(pkg._id)}
                    >
                      <LogoutAlertDialog
                        isOpen={isAlertOpenFor}
                        onOpen={onOpenAlert}
                        callback={handleDelete}
                        onClose={onCloseAlert}
                        title={"Delete"}
                        heading={`Do you want to delete this package ?`}
                        buttonViewContent={<Text>Delete</Text>}
                      />
                    </Box>
                  </MenuList>
                </Menu>
              </Flex>

              <Flex
                gap={{ base: 2, md: 100 }}
                flexDirection={{ base: "column", md: "row" }}
                alignItems={{ base: "stretch", md: "center" }}
                borderBottomWidth={{ base: "0", md: "1px" }}
                borderBottomColor={{ base: "transparent", md: "gray.200" }}
                p={{ base: 0, md: 2 }}
              >
                <Box fontSize="sm" color="gray.600" mt={2}>
                  <Text fontWeight="bold">Package Type:</Text>
                  <Text>{pkg.packageType}</Text>
                </Box>
                <Box fontSize="sm" color="gray.600" mt={2}>
                  <Text fontWeight="bold">Activity:</Text>
                  <Text>{pkg.activity}</Text>
                </Box>
                <Box fontSize="sm" color="gray.600" mt={2}>
                  <Text fontWeight="bold">Duration:</Text>
                  <Text>{pkg.duration}</Text>
                </Box>
                <Box fontSize="sm" color="gray.600" mt={2}>
                  <Text fontWeight="bold">Category:</Text>
                  <Text>{pkg.category}</Text>
                </Box>
              </Flex>

              {/* Locations */}
              <Box mt={4}>
                <Text fontSize="sm">
                  <b>Location 1:</b> {pkg?.startLocation}
                </Text>
                <Text fontSize="sm" mt={1}>
                  <b>Location 2:</b> {pkg?.endLocation}
                </Text>
              </Box>
            </Box>
          ))}
        </Grid>
      </Box>
      <Flex justifyContent="center" alignItems="center" mt={4} gap={2}>
        <Button
          size="sm"
          colorScheme="blue"
          onClick={prevPage}
          isDisabled={currentPage === 1}
        >
          Previous
        </Button>
        <Flex>
          Page {currentPage} of {totalPage}
        </Flex>
        <Button
          size="sm"
          colorScheme="blue"
          onClick={nextPage}
          isDisabled={currentPage === totalPage}
        >
          Next
        </Button>
      </Flex>
    </Box>
  );
};

export default ViewPackages;
