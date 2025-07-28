import {
  Box,
  Flex,
  GridItem,
  HStack,
  Image,
  Stack,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const DashboardTotalCount = ({
  count,
  text,
  color,
  bgColor,
  IconColor,
  imageSrc,
  borderColor,
}) => {
  return (
    <VStack
      cursor={"pointer"}
      _hover={{
        boxShadow: "rgba(0, 0, 0, 0.15) 2.4px 2.4px 3.2px;",
      }}
      transition={"all 0.3s"}
      py={2}
      px={4}
      gap={{ base: 0, sm: 4 }}
      bgColor={"white"}
      border={"1px solid #e7e6e6"}
      color={useColorModeValue("#fffff", "#00000")}
      align={"left"}
    >
      <Box
        bgColor={bgColor}
        color={IconColor}
        display={{ base: "none", sm: "block" }}
      >
        <Image w={50} h={50} src={imageSrc} />
      </Box>
      <Flex gap={2} justifyContent={"space-between"} alignItems={"center"}>
        <Box gap={3} borderLeft={"2px solid " + borderColor || "red"} pl={2}>
          <Text fontWeight={500} fontSize={"sm"}>
            {text}
          </Text>
          <Text fontWeight={600} fontSize={"lg"}>
            {count || 0}
          </Text>
        </Box>
        <IoIosArrowForward />
      </Flex>
    </VStack>
  );
};

export { DashboardTotalCount };
