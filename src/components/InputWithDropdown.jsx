/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  Box,
  Input,
  List,
  ListItem,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";

const InputWithDropdown = ({
  placeholder,
  fetchFunction,
  setSelected,
  setDetails,
  name,
}) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClick = (item) => {
    setSelected({
      target: {
        name: name,
        value: item.id,
      },
    });
    setDetails(item);
    setResults([]);
    setQuery("");
  };

  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await fetchFunction(query);
        setResults(data || []);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [query, fetchFunction]);

  return (
    <Box position="relative">
      <Input
        placeholder={placeholder}
        value={query}
        name={name}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
        _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
        variant={"filled"}
        borderRadius={"lg"}
        _focus={{
          borderColor: "blue.500",
          boxShadow: "0 0 0 1px blue.500",
        }}
        w={"100%"}
        h={"56px"}
      />
      {results.length > 0 && (
        <Box
          bg="white"
          boxShadow="md"
          mt={1}
          p={2}
          borderRadius="md"
          zIndex={10}
          position="absolute"
          w="100%"
        >
          <List>
            {loading ? (
              <ListItem p={2}>
                <Spinner size="sm" />
              </ListItem>
            ) : (
              results.map((item, index) => (
                <ListItem
                  key={item._id + index}
                  p={3}
                  _hover={{ bg: "gray.100", cursor: "pointer" }}
                  onClick={() => handleClick(item)}
                >
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="bold" fontSize={"sm"}>
                      {item.description || item.name}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      {item.email}
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      ID: {item.id}
                    </Text>
                  </VStack>
                </ListItem>
              ))
            )}
          </List>
        </Box>
      )}
    </Box>
  );
};

export default InputWithDropdown;
