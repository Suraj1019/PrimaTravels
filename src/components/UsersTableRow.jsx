import React, { useState } from "react";
import {
  Tr,
  Td,
  Button,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogCloseButton,
  Image,
  Flex,
} from "@chakra-ui/react";
import { useDisclosure } from "@chakra-ui/react";
import { MdEditNote } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import { deleteAdminUser } from "../actions/users.action";
import { Link } from "react-router-dom";

const UsersTableRow = ({ index, _id, name, email, roleId, description, reload }) => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const onDeleteUser = async () => {
    try {
      setLoading(true);
      await deleteAdminUser(_id);
      onClose();
      reload();
      toast({
        title: "Success",
        description: "User deleted successfully.",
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
  return (
    <Tr>
      <Td>{(index + 1) < 10 ? `0${(index + 1)}.` : `${(index + 1)}.`}</Td>
      <Td>{name}</Td>
      <Td>{email}</Td>
      <Td>{roleId.roleName}</Td>
      <Td>{description}</Td>
      <Td>
        <Flex align="center" justify="center">
          <Link to={`/settings/user/manage/${_id}`}>
            {/* <Button variant="outline">
            <MdEditNote />
          </Button> */}
            <Image src="/assets/edit.png" alt="edit" boxSize="1.3em" />
          </Link>
        </Flex>
      </Td>
      <Td>
        {/* <Button colorScheme="red" variant={"outline"} onClick={onOpen}>
          <MdDeleteOutline />
        </Button> */}
        <Flex align="center" justify="center">
          <Image src="/assets/Trash_duotone.png" alt="Delete" boxSize="1.5em" />
        </Flex>
        <AlertDialog isOpen={isOpen} onClose={onClose}>
          <AlertDialogOverlay>
            <AlertDialogContent>
              <AlertDialogHeader fontSize="lg" fontWeight="bold">
                Delete User
              </AlertDialogHeader>

              <AlertDialogCloseButton />

              <AlertDialogBody>
                Are you sure? You can't undo this action afterwards.
              </AlertDialogBody>

              <AlertDialogFooter>
                <Button
                  _hover={"none"}
                  isLoading={loading}
                  colorScheme="red"
                  variant={"outline"}
                  onClick={onDeleteUser}
                >
                  Delete
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialogOverlay>
        </AlertDialog>
      </Td>
    </Tr>
  );
};

export default UsersTableRow;
