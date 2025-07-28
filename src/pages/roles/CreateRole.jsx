import { Loading } from "../../components/Loading";
import {
  Stack,
  Text,
  Input,
  Textarea,
  Button,
  useToast,
  Box,
  FormLabel,
  FormControl,
  Heading,
  Flex,
} from "@chakra-ui/react";
import { RoleAccessController } from "../../components/RoleAccessController";
import { config } from "../../configs/roles.config";
import { useContext, useState } from "react";
import { addRole } from "../../actions/role.actions";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";
import { AuthContext } from "../../providers/AuthValidationLayer";

const CreateRole = () => {
  const { token } = useContext(AuthContext);
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [roleAccess, setRoleAccess] = useState(config);
  const [isLoading, setLoading] = useState(false);
  const toast = useToast();

  const onAddRole = async () => {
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

    setLoading(true);

    try {
      await addRole(payload, token);
      setRoleName("");
      setRoleDescription("");
      setRoleAccess(config);
      toast({
        title: "Success",
        description: "New role added",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    } catch (error) {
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

  const handleRoleChange = (value, index) => {
    const newState = [...roleAccess];
    newState[index] = value;
    setRoleAccess(newState);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/settings", title: "Settings" },
          { link: "/settings/roles/create", title: "Create Role", on: true },
        ]}
      />
      <Stack  >
        <Box bg={"white"} borderRadius={"2xl"} p={6}>
        <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} >
          <Heading fontSize="lg" mb={4} color={"#1A202C"}>
            Role Details
          </Heading>
          <Text color={"#90A3BF"}>Step 1 of 4</Text>
        </Flex>
        <Box gap={4}>
          {/* <Text whiteSpace={"nowrap"} _after={{ content: `'*'`, color: "red" }}>
            {" "}
            Role Name
          </Text> */}
          <FormControl isRequired>
            <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={"roleName"}>{"Role Name"}</FormLabel>
            <Input
            type="text"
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

        
        {config?.map((item, index) => (
          <RoleAccessController
            data={item}
            key={item.heading + index}
            step={index + 2}
            onChange={(value) => handleRoleChange(value)}
          />
        ))}

        <Button onClick={onAddRole} borderRadius={"lg"}>
          {" "}
          Add{" "}
        </Button>
      </Stack>
    </Box>
  );
};

export default CreateRole;
