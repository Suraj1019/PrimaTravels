import { Link } from "react-router-dom";
import {
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Text,
  Flex,
  Stack,
  // useColorMode,
} from "@chakra-ui/react";
import { useActive } from "../hooks/useActive.hook";
import PropTypes from "prop-types";

const SidebarTab = ({ data: { heading, icon, submenu, rootPath } }) => {
  const { isActive } = useActive();
  // const { colorMode } = useColorMode();

  if (submenu.length === 0) {
    return (
      <Link to={rootPath} border={"none"}>
        <Flex
          alignItems="center"
          gap={3}
          px={4}
          py={2}
          mb={3}
          bg={isActive(rootPath) ? "brand.secondary" : "brand.accent"}
          color={"white"}
          fontWeight={isActive(rootPath) && "bold"}
          borderLeft={isActive(rootPath) && "4px solid white"}
        >
          <Text fontSize={20}>{icon}</Text>
          <Text> {heading} </Text>
        </Flex>
      </Link>
    );
  }

  return (
    <AccordionItem mb={3} border={"none"} color={"white"}>
      <AccordionButton>
        <Flex gap={3} alignItems={"center"} as="span" flex="1" textAlign="left">
          <Text fontSize={20}> {icon} </Text>
          <Text> {heading} </Text>
        </Flex>
        <AccordionIcon />
      </AccordionButton>
      <AccordionPanel p={2}>
        <Stack spacing={1}>
          {submenu?.map(({ label, path }, index) => (
            <Link
              to={path}
              key={label + index}
              fontWeight={isActive(rootPath) && "bold"}
              color="white"
              _hover={{ textDecoration: "none" }}
            >
              <Text
                fontSize={14}
                _hover={{
                  bg: isActive(path) ? "brand.secondary" : "brand.accent",
                  color: "white",
                }}
                color={"white"}
                bg={isActive(path) && "brand.secondary"}
                pl={8}
                pr={2}
                py={2}
                display="block"
                textDecoration="none"
              >
                {label}
              </Text>
            </Link>
          ))}
        </Stack>
      </AccordionPanel>
    </AccordionItem>
  );
};
SidebarTab.propTypes = {
  data: PropTypes.shape({
    heading: PropTypes.string.isRequired,
    icon: PropTypes.node.isRequired,
    submenu: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        path: PropTypes.string.isRequired,
      })
    ).isRequired,
    rootPath: PropTypes.string.isRequired,
  }).isRequired,
};

export { SidebarTab };
