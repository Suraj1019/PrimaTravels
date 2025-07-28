import { useState, useEffect } from "react";
import { Box, FormControl, FormLabel, GridItem, Input, List, ListItem, Spinner } from "@chakra-ui/react";
import PropTypes from "prop-types";
import { MdHistory } from "react-icons/md";
import { fetchSuggestions } from "../actions/location.actions";
import React,{ forwardRef, useImperativeHandle } from "react";

// eslint-disable-next-line react/prop-types
const InputSuggestionWithExposeRef = forwardRef(({ name, placeholder,label, tripType, filter },ref) => {
  const [capturedValue, setCapturedValue] = useState("");
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSuggestionVisible, setIsSuggestionVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    setValue: (newValue) => setCapturedValue(newValue),
    getValue: () => capturedValue,
  }));


  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const storedSearches =
      JSON.parse(localStorage.getItem(`${name}_${tripType}_${filter}`)) || [];
    setRecentSearches(storedSearches);
  }, [name, tripType]);

  const handleInputChange = (input) => {
    setCapturedValue(input);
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

  const getSuggestionsFromServer = async (input) => {
    setLoading(true);
    try {
      const data = await fetchSuggestions(input, filter);
      setResults(data?.data || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let timer = setTimeout(() => {
      if (capturedValue) {
        getSuggestionsFromServer(capturedValue);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [capturedValue]);

  return (
    <FormControl
      onFocus={() => setIsSuggestionVisible(true)}
      onBlur={(e) => {
        if (!e.relatedTarget || !e.relatedTarget.closest(".suggestion-item")) {
          setTimeout(() => setIsSuggestionVisible(false), 200);
        }
      }} // Delay to allow click selection
    >
      <Box position="relative">
        <GridItem pos="relative" w={"100%"}>
          <FormControl w={"100%"}>
            <FormLabel fontSize="sm" color={"#666666"} htmlFor={name} mb={-4}>{label}</FormLabel>
            <Input
              placeholder={placeholder}
              _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
              id={name}
              name={name}
              variant={"flushed"}
              borderRadius={0}
              type="text"
              value={capturedValue}
              onChange={(e) => handleInputChange(e.target.value)}
              required={true}
              autoComplete={"off"}
              _focus={{
                borderColor: "blue.500",
                boxShadow: "0 0 0 1px blue.500",
              }}
              // onBlur={onBlur}
              // padding={pattern}
              w={"100%"}
              h={"56px"}
            />
          </FormControl>
        </GridItem>
        {/* <LabelInput
          value={capturedValue}
          onChange={(e) => handleInputChange(e.target.value)}
          name={name}
          placeholder={placeholder}
          label={placeholder}
          isRequired={true}
          isAutoCompleteOff={true}
          variant={"flushed"}
          borderRadius={0}
        /> */}

        {isSuggestionVisible &&
          (recentSearches.length > 0 || results.length > 0) && (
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
                    <ListItem
                      display={"flex"}
                      alignItems={"center"}
                      gap={2}
                      mb={2}
                      p={2}
                      color={"gray.500"}
                      className="suggestion-item"
                    >
                      <p>Recent Searches</p>
                      <MdHistory />
                    </ListItem>
                    {recentSearches.map((search, index) => (
                      <ListItem
                        key={`recent-${index}`}
                        px={3}
                        py={2}
                        _hover={{ bg: "gray.100", cursor: "pointer" }}
                        onClick={() => handleSelect({ description: search })}
                        className="suggestion-item"
                      >
                        {search}
                      </ListItem>
                    ))}
                  </>
                )}

                {/* Loading Indicator */}
                {loading && (
                  <ListItem
                    display={"flex"}
                    alignItems={"center"}
                    gap={2}
                    my={2}
                    p={2}
                    color={"gray.500"}
                    className="suggestion-item"
                  >
                    <Spinner size="sm" />
                  </ListItem>
                )}

                {/* Filtered Results */}
                {results.length > 0 && (
                  <>
                    <ListItem
                      display={"flex"}
                      alignItems={"center"}
                      gap={2}
                      my={2}
                      p={2}
                      color={"gray.500"}
                      className="suggestion-item"
                    >
                      <p>Results</p>
                    </ListItem>
                    {results.map((result, index) => (
                      <ListItem
                        key={`result-${index}`}
                        px={3}
                        py={2}
                        _hover={{ bg: "gray.100", cursor: "pointer" }}
                        onClick={() => handleSelect(result)}
                        className="suggestion-item"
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
});
InputSuggestionWithExposeRef.propTypes = {
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  tripType: PropTypes.string.isRequired,
};

export default InputSuggestionWithExposeRef;
