import { useEffect, useState } from "react";
import { Box, Table, Thead, Tbody, Tr, Th, useToast, Flex, Text, Input, Heading } from "@chakra-ui/react";
import { fetchAllAdminUsers } from "../../actions/users.action";
import UsersTableRow from "../../components/UsersTableRow";
import { Unauthorized } from "../../components/Unauthorized";
import { Loading } from "../../components/Loading";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";
import { TbArrowsSort, TbSettings } from "react-icons/tb";
import { ImFilter } from "react-icons/im";
import { FiSearch } from "react-icons/fi";

const UsersList = () => {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);

  const getUsersList = async () => {
    try {
      setLoading(true);
      const { totalPages: fetchedTotalPages, data } = await fetchAllAdminUsers(
        page
      );
      if (fetchedTotalPages) {
        setTotalPages(fetchedTotalPages);
        setUsers(data);
      }
    } catch (error) {
      setError(error.message);
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        isClosable: true,
        duration: 9000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
    getUsersList();
  }, [page]);

  if (error === "Unauthorized user") {
    return <Unauthorized />;
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/settings", title: "Settings" },
          { link: "/settings/user/manage", title: "Manage User", on: true },
        ]}
      />
      <Flex
        justifyContent={"space-between"}
        flexDirection={{ base: "column", md: "row" }}
      >
        <Heading fontSize={"xl"} py={4} color={"#333B69"}>
          User List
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
        <Table variant="simple" size={"sm"}>
          <Thead>
            <Tr>
              <Th color={"#718EBF"}>Sr.no</Th>
              <Th color={"#718EBF"}>Name</Th>
              <Th color={"#718EBF"}>Email</Th>
              <Th color={"#718EBF"}>Role</Th>
              <Th color={"#718EBF"}>Description</Th>
              <Th color={"#718EBF"} textAlign={"center"}>Edit</Th>
              <Th color={"#718EBF"} textAlign={"center"}>Delete</Th>
            </Tr>
          </Thead>
          <Tbody>
            {users?.map((user, index) => (
              <UsersTableRow
                key={user?._id}
                {...user}
                index={index}
                reload={getUsersList}
              />
            ))}
          </Tbody>
        </Table>
      </Box>
    </Box>
  );
};

export default UsersList;
