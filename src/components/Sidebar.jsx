import { SidebarTab } from "./SidebarTab";
import {
  Accordion,
  Text,
  useColorMode,
  useColorModeValue,
} from "@chakra-ui/react";
import { Stack } from "@chakra-ui/react";
import { useActive } from "../hooks/useActive.hook";
import { menu } from "../constants/pages";

const Sidebar = () => {
  const { isActive } = useActive();
  const { colorMode } = useColorMode();

  return (
    <Stack
      display={["none", "none", "none", "flex"]}
      bg={useColorModeValue("brand.accent", "black")}
      color={useColorModeValue("black", "white")}
      userSelect={"none"}
      w={270}
      minW={270}
      overflow={"auto"}
      pt={6}
      gap={2}
      zIndex={999}
    >
      <Text
        fontSize={"1.5rem"}
        textAlign={"center"}
        fontWeight={800}
        color={"white"}
        mb={4}
      >
        Prima Travels
      </Text>
      {/* <Box px={3}>
        <Input placeholder="Search" borderRadius="0" />
      </Box> */}
      <Accordion allowToggle>
        {menu.map((item, index) => (
          <SidebarTab
            data={item}
            key={index}
            color={isActive("/") || colorMode === "dark" ? "#000" : "#ffffff"}
          />
        ))}
      </Accordion>
    </Stack>
  );
};

export { Sidebar };
