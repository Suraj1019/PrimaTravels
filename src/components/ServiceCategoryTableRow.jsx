import React, { useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { Tr, Td, Button, useToast } from "@chakra-ui/react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import { deleteServiceCategory } from "../actions/services.action";

const ServiceCategoryTableRow = ({
  _id,
  name,
  description,
  services,
  index,
  reload,
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const onDeleteServiceCategory = async () => {
    setLoading(true);

    try {
      await deleteServiceCategory(_id);
      onClose();
      reload();
      toast({
        title: "Success",
        description: "Service category deleted!",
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
      <Td>{index + 1}</Td>
      <Td>{name}</Td>
      <Td>{description}</Td>
      <Td>{services?.length || 0}</Td>
      <Td>
        <Button colorScheme="red" variant="outline" onClick={onOpen}>
          <MdDeleteOutline />
        </Button>
        <AlertDialog isOpen={isOpen} onClose={onClose}>
          <AlertDialogOverlay>
            <AlertDialogContent>
              <AlertDialogHeader fontSize="lg" fontWeight="bold">
                Delete Service Category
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
                  onClick={onDeleteServiceCategory}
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

export default ServiceCategoryTableRow;
