import React from "react";
import { Tr, Td, useColorModeValue } from "@chakra-ui/react";

const CustomerTableRow = ({ _id, name, gender, mobileNumber, index }) => {
  return (
    <Tr key={_id} color={useColorModeValue("black", "white")}>
      <Td>{index + 1}</Td>
      <Td>{name}</Td>
      <Td>{mobileNumber}</Td>
      <Td>{gender}</Td>
    </Tr>
  );
};

export default CustomerTableRow;
