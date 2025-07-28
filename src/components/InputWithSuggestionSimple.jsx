/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  Box,
  FormControl,
  Input,
  List,
  ListItem,
  Spinner,
} from "@chakra-ui/react";
import { fetchSuggestions } from "../actions/location.actions";

const InputWithSuggestionSimple = ({
  name,
  placeholder,
  value = "",
  tripType = "",
  filter,
}) => {
  const [capturedValue, setCapturedValue] = useState(value);
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSuggestionVisible, setIsSuggestionVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const storedSearches =
      JSON.parse(localStorage.getItem(`${name}_${tripType}_${filter}`)) || [];
    setRecentSearches(storedSearches);
  }, [name, tripType]);

  const handleInputChange = (input) => {
    setCapturedValue(input);
  };

  const getSuggestionsFromServer = async (input) => {
    setLoading(true); // Show spinner
    try {
      const data = await fetchSuggestions(input, filter); // Await the async fetch
      setResults(data?.data || []); // Update results
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setResults([]); // Handle error scenario
    } finally {
      setLoading(false); // Hide spinner
    }
  };

  const handleSelect = (value) => {
    setCapturedValue(value.description);
    setResults([]);
    setIsSuggestionVisible(false);
    // Update recent searches
    const updatedSearches = [
      value.description,
      ...recentSearches.filter((item) => item !== value.description),
    ];
    const limitedSearches = updatedSearches.slice(0, 3);
    setRecentSearches(limitedSearches);

    // Save recent searches to localStorage
    localStorage.setItem(
      `${name}_${tripType}_${filter}`,
      JSON.stringify(limitedSearches)
    );
  };

  useEffect(() => {
    let timer = setTimeout(() => {
      if (capturedValue) {
        getSuggestionsFromServer(capturedValue);
      }
    }, 500); // Debouncing the input

    return () => clearTimeout(timer); // Cleanup timeout on input change
  }, [capturedValue]);

  return (
    <FormControl
      onFocus={() => setIsSuggestionVisible(true)}
      onBlur={() => setTimeout(() => setIsSuggestionVisible(false), 200)} // Delay to allow click selection
    >
      <Box position="relative">
        <Input
          value={capturedValue}
          onChange={(e) => handleInputChange(e.target.value)}
          name={name}
          placeholder={placeholder}
          isRequired={true}
          autoComplete="off"
        />
        {isSuggestionVisible &&
          (results.length > 0 || recentSearches.length > 0) && (
            <Box
              bg="white"
              boxShadow="md"
              mt={1}
              p={2}
              borderRadius="md"
              zIndex={10}
              maxH="350px"
              overflowY="auto"
              border="1px solid"
              borderColor="gray.200"
              position="absolute"
              w="100%"
            >
              <List>
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <>
                    <ListItem fontWeight="bold" p={2} color="gray.500">
                      Recent Searches
                    </ListItem>
                    {recentSearches.map((search, index) => (
                      <ListItem
                        key={`recent-${index}`}
                        p={2}
                        _hover={{ bg: "gray.100", cursor: "pointer" }}
                        onClick={() => handleSelect({ description: search })}
                      >
                        {search}
                      </ListItem>
                    ))}
                  </>
                )}

                {/* Loading Indicator */}
                {loading && (
                  <ListItem p={2}>
                    <Spinner size="sm" />
                  </ListItem>
                )}

                {/* Search Results */}
                {results.length > 0 && (
                  <>
                    <ListItem fontWeight="bold" p={2} color="gray.500">
                      Results
                    </ListItem>
                    {results.map((result, index) => (
                      <ListItem
                        key={`result-${index}`}
                        p={2}
                        _hover={{ bg: "gray.100", cursor: "pointer" }}
                        onClick={() => handleSelect(result)}
                      >
                        {result.description}
                      </ListItem>
                    ))}
                  </>
                )}
              </List>
            </Box>
          )}
      </Box>
    </FormControl>
  );
};

export default InputWithSuggestionSimple;
