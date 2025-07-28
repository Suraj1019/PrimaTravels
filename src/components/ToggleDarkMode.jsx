import { useColorMode, Switch } from "@chakra-ui/react";

export const ToggleDarkMode = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Switch
      size="md"
      onChange={toggleColorMode}
      defaultChecked={colorMode === "dark"}
    />
  );
};
