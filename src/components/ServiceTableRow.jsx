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
} from "@chakra-ui/react";
import React, { useState } from "react";
import { MdEditNote } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import { Link } from "react-router-dom";
import { deleteService } from "../actions/services.action";
import toast from "react-hot-toast";

const ServiceTableRow = ({ _id, index, name, description, reload }) => {
  const [isLoading, setLoading] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const onDeleteService = async () => {
    setLoading(true);

    try {
      await deleteService(_id);
      onClose();
      reload();
      toast.success("Deleted");
    } catch (error) {
      toast.error(error.message);
    }

    setLoading(false);
  };

  return (
    <Tr>
      <Td>{index + 1}</Td>
      <Td>{name}</Td>
      <Td>{description}</Td>
      <Td w={22}>
        <Link to={`/services/update/${_id}`}>
          <Button size={"sm"} variant={"outline"}>
            {" "}
            <MdEditNote />{" "}
          </Button>
        </Link>
      </Td>
      <Td w={22}>
        <Button
          size={"sm"}
          variant={"outline"}
          colorScheme="red"
          onClick={onOpen}
        >
          {" "}
          <MdDeleteOutline />{" "}
        </Button>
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
                  onClick={onDeleteService}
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

export default ServiceTableRow;
