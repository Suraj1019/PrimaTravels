import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Tr,
  Td,
  Button,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogCloseButton,
  useDisclosure,
  useToast,
  Text,
  Image,
} from "@chakra-ui/react";
import { MdEditNote } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { deleteRole } from "../actions/role.actions";
import moment from 'moment';
// import TrashIcon from '/assets/images/Trash_duotone.png';

const RoleTableRow = ({ data: { _id, roleName,roleDescription,assignedAdmin,createdAt },srNo, reload }) => {
  const toast = useToast();
  const [isLoading, setLoading] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const onDeleteRole = async () => {
    setLoading(true);

    try {
      await deleteRole(_id);
      onClose();
      reload();
      toast({
        title: "Success",
        description: "Role deleted successfully.",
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
      <Td > {srNo < 10 ? `0${srNo}.` : `${srNo}.`} </Td>
      <Td w={52}> {roleName} </Td>
      <Td w={52}> {roleDescription} </Td>
      <Td> {moment(createdAt).format('DD/MM/YYYY')} </Td>
      <Td textAlign={"center"}> {assignedAdmin ?? 0} </Td>
      <Td w={22} textAlign={"center"}>
        <Link to={`/settings/roles/manage/${_id}`}>
          {/* <Button size={"sm"} variant={"outline"}> */}
          {/* <Button size={"lg"} variant={"unstyled"} textAlign={"center"}> */}
            {/* {" "} */}
           <Image src="/assets/edit.png" alt="edit" boxSize="1.3em" />
            {/* <MdEditNote /> */}
            {/* {" "} */}
          {/* </Button> */}
        </Link>
      </Td>
      <Td w={22}>
        {/* <Button
          size={"sm"}
          variant={"outline"}
          colorScheme="red"
          onClick={onOpen}
        > */}
          {/* {" "}
          <MdDeleteOutline />{" "} */}
           <Image src="/assets/Trash_duotone.png" alt="Delete" boxSize="1.5em" />
        {/* </Button> */}
        <AlertDialog isOpen={isOpen} onClose={onClose}>
          <AlertDialogOverlay>
            <AlertDialogContent>
              <AlertDialogHeader fontSize="lg" fontWeight="bold">
                Delete Role
              </AlertDialogHeader>

              <AlertDialogCloseButton />

              <AlertDialogBody>
                Are you sure? You can't undo this action afterwards.
              </AlertDialogBody>

              <AlertDialogFooter>
                <Button
                  _hover={"none"}
                  isLoading={isLoading}
                  colorScheme="red"
                  variant={"outline"}
                  onClick={onDeleteRole}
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

export { RoleTableRow };
