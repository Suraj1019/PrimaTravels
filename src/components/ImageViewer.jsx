import React from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  Image,
  Box,
  Flex,
} from "@chakra-ui/react";

const ImageViewer = ({ isOpen, onClose, imageUrl }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size={{ base: "full", md: "md" }}>
      <ModalOverlay />
      <ModalContent>
        <ModalBody
          h={"100%"}
          display={"flex"}
          flexDirection={"column"}
          justifyContent={"center"}
        >
          <Image src={imageUrl} alt="Viewer" />
        </ModalBody>
        <ModalCloseButton />
      </ModalContent>
    </Modal>
  );
};

export default ImageViewer;
