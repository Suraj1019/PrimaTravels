import React, { useState } from "react";
import { Tr, Td, Switch, useToast } from "@chakra-ui/react";
import { MdDeleteOutline } from "react-icons/md";
import { MdEditNote } from "react-icons/md";
import {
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
import { Link } from "react-router-dom";
import { deleteOneRegion } from "../actions/regions.action";

const RegionTableRow = ({ _id, regionName, city, isActive, index, reload }) => {
  const [loading, setLoading] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const onDeleteRegion = async () => {
    try {
      setLoading(true);
      await deleteOneRegion(_id);
      onClose();
      reload();
      toast({
        title: "Success",
        description: "Region deleted successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Tr>
      <Td>{index + 1}</Td>
      <Td>{regionName}</Td>
      <Td>{city}</Td>
      <Td>
        <Switch colorScheme="teal" size="md" isChecked={isActive} />
      </Td>
      <Td w={22}>
        <Link to={`/settings/region/manage/${_id}`}>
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
                Delete Region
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
                  onClick={onDeleteRegion}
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

export default RegionTableRow;
