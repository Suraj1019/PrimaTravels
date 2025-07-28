import { useEffect, useState } from "react";
import {
  Stack,
  Text,
  Input,
  Textarea,
  Button,
  useToast,
  Box,
  Heading,
  Flex,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { RoleAccessController } from "../../components/RoleAccessController";
import { useParams } from "react-router-dom";
import { getRoleById, updateRole } from "../../actions/role.actions";
import { Loading } from "../../components/Loading";
import { config } from "../../configs/roles.config";
import { Unauthorized } from "../../components/Unauthorized";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";

const EditRole = () => {
  const { id } = useParams();
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [roleAccess, setRoleAccess] = useState(config);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState();
  const toast = useToast();

  const loadRole = async () => {
    setLoading(true);

    try {
      let data = await getRoleById(id);

      setRoleName(data.roleName);
      setRoleDescription(data.roleDescription);
      setRoleAccess(data.roleAccess);
    } catch (error) {
      console.error(error);
      setError(error.message);
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }

    setLoading(false);
  };

  const onUpdateRole = async () => {
    const payload = {
      roleName,
      roleDescription,
      roleAccess,
    };

    if (!roleName || !roleDescription) {
      toast({
        title: "Error",
        description: "Role Name or Description not provided",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      return;
    }

    try {
      await updateRole(payload, id);
      toast({
        title: "Success",
        description: "Updated",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const handleRoleChange = (value, index) => {
    const newState = [...roleAccess];
    newState[index] = value;
    setRoleAccess(newState);
  };

  useEffect(() => {
    loadRole();
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  if (error == "Unauthorized user") {
    return <Unauthorized />;
  }

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/settings", title: "Settings" },
          { link: "/settings/roles/create", title: "Edit Role", on: true },
        ]}
      />

      <Stack>
        <Box bg={"white"} borderRadius={"2xl"} p={6}>
               <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} >
                 <Heading fontSize="lg" mb={4} color={"#1A202C"}>
                   Role Details
                 </Heading>
                 <Text color={"#90A3BF"}>Step 1 of 4</Text>
                  </Flex>
          {/* <Input
            value={roleName}
            placeholder="Role Name"
            w={300}
            borderRadius={0}
            borderColor={"gray.500"}
            onChange={(e) => setRoleName(e.target.value)}
          /> */}
        <Box gap={4}>
                  {/* <Text whiteSpace={"nowrap"} _after={{ content: `'*'`, color: "red" }}>
                    {" "}
                    Role Name
                  </Text> */}
                  <FormControl isRequired>
                    <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"roleName"}>{"Role Name"}</FormLabel>
                    <Input
                      variant={"filled"}
                      value={roleName}
                      name="roleName"
                      placeholder="Enter Role Name"
                      w={300}
                      borderRadius={"lg"}
                      // borderColor={"gray.500"}
                      onChange={(e) => setRoleName(e.target.value)}
                    />
                  </FormControl>
                </Box>
        {/* <Box gap={4}>
          <Text whiteSpace={"nowrap"} _after={{ content: `'*'`, color: "red" }}>
            {" "}
            Description{" "}
          </Text>
          <Textarea
            value={roleDescription}
            placeholder="Role Description"
            w={300}
            borderRadius={0}
            borderColor={"gray.500"}
            onChange={(e) => setRoleDescription(e.target.value)}
          />
        </Box> */}
        <Box gap={4} py={4}>
          {/* <Text whiteSpace={"nowrap"} _after={{ content: `'*'`, color: "red" }}>
            {" "}
            Description{" "}
          </Text> */}
           <FormControl isRequired>
            <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"roleName"}>{"Description"}</FormLabel>
          <Textarea
            value={roleDescription}
            placeholder="Role Description"
            w={"50%"}
            borderRadius={"lg"}
            // borderColor={"gray.500"}

            onChange={(e) => setRoleDescription(e.target.value)}
            variant={"filled"}
            resize="none"
          />
          </FormControl>
        </Box>
        </Box>

        {roleAccess?.map((item, index) => (
          <RoleAccessController
            data={item}
            key={item.heading + index}
            step={index + 2}
            onChange={(value) => handleRoleChange(value)}
          />
        ))}
        <Button onClick={onUpdateRole} borderRadius={"lg"}>
          {" "}
          Save{" "}
        </Button>
      </Stack>
    </Box>
  );
};

export default EditRole;
