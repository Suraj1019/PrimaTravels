import { Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardBody,
  Stack,
  Heading,
  StackDivider,
  Text,
  HStack,
  useColorModeValue,
  Flex,
  Box,
} from "@chakra-ui/react";

import { GoArrowUpRight } from "react-icons/go";
import { FaArrowTrendUp } from "react-icons/fa6";
import { HiUsers } from "react-icons/hi2";

const SettingsCard = ({ title, pages }) => {
  return (
    <Card
      userSelect={"none"}
      boxShadow={"none"}
      bg={useColorModeValue("brand.bg.primary", "brand.text.primary")}
      border={"1px solid #f2f2f2"}
      borderRadius={"2xl"}
      pl={2}
    >
      <CardHeader>
        <Flex flexDirection={"row"} justifyContent={"space-between"} alignItems={"center"}>
        <Heading size="md" fontWeight={500}>
          {title}
        </Heading>
        <Box borderRadius={"full"} bg={"#b0b2f5"} p={3}>
        <HiUsers fontSize={"3xl"} color="#3D42DF"/>
        </Box>
        </Flex>
      </CardHeader>

      <CardBody>
        <Stack divider={<StackDivider />} spacing="2">
          {pages.map(({ label, path }, index) => (
            <Link to={path} key={label + index}>
              <Flex
                fontSize={14}
                spacing={1}
                _hover={{ color: "brand.accent", fontWeight: 500 }}
                flexDirection={"row"}
                justifyContent={"space-between"}
                px={1}
              >
                <Text color={"#626262"}>{label}</Text>
                {/* <GoArrowUpRight fontSize={10} /> */}
                <FaArrowTrendUp fontSize={16} color="#396AFF" />
              </Flex>
            </Link>
          ))}
        </Stack>
      </CardBody>
    </Card>
  );
};

export { SettingsCard };
