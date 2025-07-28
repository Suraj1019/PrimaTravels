import { Box, Flex, IconButton, VStack, Text, Divider } from "@chakra-ui/react";
// import { RepeatIcon } from "@chakra-ui/icons";
import InputWithSuggestionNew from "./InputWithSuggestionsNew";
// import InputWithSuggestionNew from "./InputWithSuggestionNew";

const FromToLocationSelector = ({
  fromName,
  toName,
  tripType,
  filter,
  onFromChange,
  onToChange,
  onSwap,
}) => {
  return (
    <VStack align="stretch" spacing={4} pb={4}>
      <Flex justify="space-between" align="flex-start" gap={2}>
        {/* From Field */}
        <Box flex="1">
          <Text fontSize="sm" color="gray.500" mb={1}>
            From
          </Text>
          <InputWithSuggestionNew
            name="from"
            placeholder="Enter pickup location"
            tripType={tripType}
            filter={filter}
            onChange={onFromChange}
          />
        </Box>

        {/* Swap Button */}
        <IconButton
          icon={"<RepeatIcon />"}
          variant="outline"
          colorScheme="blue"
          size="sm"
          isRound
          mt={6}
          onClick={onSwap}
          aria-label="Swap locations"
        />
        
        {/* To Field */}
        <Box flex="1">
          <Text fontSize="sm" color="gray.500" mb={1}>
            To
          </Text>
          <InputWithSuggestionNew
            name="to"
            placeholder="Enter drop location"
            tripType={tripType}
            filter={filter}
            onChange={onToChange}
          />
        </Box>
      </Flex>
      <Divider />
    </VStack>
  );
};

export default FromToLocationSelector;
