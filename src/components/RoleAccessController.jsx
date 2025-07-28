import { useEffect, useState } from "react";
import {
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Checkbox,
  CheckboxGroup,
  Flex,
} from "@chakra-ui/react";
import PropTypes from "prop-types";

const RoleAccessController = ({ data,step,onChange }) => {
  const [state, setState] = useState(data);

  const onAccessChange = (value, index) => {
    const newState = { ...data };
    newState.types[index].access = value;
    setState(newState);
  };

  const onProvideAllAccess = (value, index) => {
    const newState = { ...data };

    if (value) {
      newState.types[index].access = ["GET", "POST", "PATCH", "DELETE"];
    } else {
      newState.types[index].access = [];
    }

    setState(newState);
  };

  useEffect(() => {
    if (typeof onChange === "function") {
      onChange(state);
    }
  }, [state]);

  return (
    <TableContainer  bg={"white"} borderRadius={"2xl"} p={6} mt={2}>
     
       <Flex justifyContent={"space-between"} fontSize={"0.875rem"} letterSpacing={0} px={3}>
                <Text fontSize={22} fontWeight={500} my={2}>
        {" "}
        {state.heading}{" "}
      </Text>
                <Text color={"#90A3BF"}>Step {step} of 4</Text>
              </Flex>
      <Table variant="simple" fontSize={15}>
        <Thead>
          <Tr textAlign="center">
            <Th w={"50%"}>Permission</Th>
            <Th textAlign="center"> Full Access </Th>
            <Th textAlign="center"> Create </Th>
            <Th textAlign="center"> View </Th>
            <Th textAlign="center"> Edit </Th>
            <Th textAlign="center"> Delete </Th>
          </Tr>
        </Thead>
        <Tbody>
          {state?.types?.map(({ subHeading, access }, index) => (
            <Tr key={subHeading + index} textAlign="center">
              <Td> {subHeading} </Td>
              <Td  textAlign="center">
                <Checkbox
                  isChecked={access.length === 4 ? true : false}
                  onChange={(e) => {
                    onProvideAllAccess(e.target.checked, index);
                  }}
                  borderColor={"gray.500"}
                />
              </Td>
              <CheckboxGroup
                key={access}
                defaultValue={access}
                onChange={(value) => onAccessChange(value, index)}
              >
                <Td textAlign="center">
                  {" "}
                  <Checkbox value={"POST"} borderColor={"gray.500"} />{" "}
                </Td>
                <Td textAlign="center">
                  {" "}
                  <Checkbox value={"GET"} borderColor={"gray.500"} />{" "}
                </Td>
                <Td textAlign="center">
                  {" "}
                  <Checkbox value={"PATCH"} borderColor={"gray.500"} />{" "}
                </Td>
                <Td textAlign="center">
                  {" "}
                  <Checkbox value={"DELETE"} borderColor={"gray.500"} />{" "}
                </Td>
              </CheckboxGroup>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

RoleAccessController.propTypes = {
    step: PropTypes.string,
    data: PropTypes.object,
    onChange: PropTypes.func.isRequired,
};

export { RoleAccessController };
