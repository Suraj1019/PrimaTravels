import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import { theme } from "../configs/theme.config";
import PropTypes from 'prop-types';

const ChakraUiProvider = ({ children }) => {
  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      {children}
    </ChakraProvider>
  );
};
ChakraUiProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ChakraUiProvider;
