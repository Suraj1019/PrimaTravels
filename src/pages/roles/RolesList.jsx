import { Table, Thead, Tbody, Tr, Th, Box, Flex, Text, Input, Heading } from "@chakra-ui/react";
import { RoleTableRow } from "../../components/RoleTableRow";
import { useToast } from "@chakra-ui/react";
import { useContext, useEffect, useState } from "react";
import { Loading } from "../../components/Loading";
import { fetchRoles } from "../../actions/role.actions";
import { Unauthorized } from "../../components/Unauthorized";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";
import { AuthContext } from "../../providers/AuthValidationLayer";
import { TbArrowsSort, TbSettings } from "react-icons/tb";
import { ImFilter } from "react-icons/im";
import { FiSearch } from "react-icons/fi";

const RolesList = () => {
  const toast = useToast();
  const { token } = useContext(AuthContext);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  const getRoles = async () => {
    try {
      setLoading(true);
      let data = await fetchRoles(token);
      setData(data);
    } catch (error) {
      console.log(error);
      setError(error.message);
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 9000,
        isClosable: true,
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    getRoles();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error === "Unauthorized user") {
    return <Unauthorized />;
  }

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/settings", title: "Settings" },
          { link: "/settings/roles/manage", title: "Manage Roles", on: true },
        ]}
      />
         <Flex
                justifyContent={"space-between"}
                flexDirection={{ base: "column", md: "row" }}
              >
                <Heading fontSize={"xl"} py={4} color={"#333B69"}>
                  Role List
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
                    {/* <Button borderRadius={0} size={"sm"} onClick={() => handleSearch()}>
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
              </Flex>
      <Box px={6} py={8} bg={"white"} borderRadius={"2xl"}>
        <Table>
          <Thead>
            <Tr>
              <Th color={"#718EBF"}>S.NO</Th>
              <Th color={"#718EBF"}>Role Name</Th>
              <Th color={"#718EBF"}>Description</Th>
              <Th color={"#718EBF"}>Created On</Th>
              <Th color={"#718EBF"} textAlign={"center"}>Assigned Admins</Th>
              <Th color={"#718EBF"} textAlign={"center"}>Edit</Th>
              <Th color={"#718EBF"} Align={"center"}>Delete</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data?.map((ele, index) => (
              <RoleTableRow key={index} data={ele} srNo={index+1} reload={getRoles} />
            ))}
          </Tbody>
        </Table>
      </Box>
    </Box>
  );
};

export default RolesList;
