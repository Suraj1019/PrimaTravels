import { Avatar, Button, Box, Text, Flex, Stack, Grid, GridItem } from "@chakra-ui/react";

const DashboardCard = ({ label, data,footer }) => {
    return (
        <Box
  width="350px"
  minW={"180px"}
  aspectRatio={1} 
  borderWidth="1px"
  borderRadius="lg"
//   boxShadow="md"
  p={7}
  border={0}
  backgroundColor="white"
>
  <Flex direction="column" h="100%">
    {/* Header */}
    <Flex justify="flex-start" align="center">
      <Text fontSize="xl" fontWeight="bold" color="#396AFF">
        {label}
      </Text>
    </Flex>

    {/* Body */}
    <Box flex="1" mt={4} overflowY="auto">
      {data.map((record, index) => {
        const [key, value] = Object.entries(record)[0];
        return (
          <Flex key={index} justifyContent="space-between" py={1}>
            <Text textAlign="left" color="#232323">{key}</Text>
            <Text fontWeight={600}>{value}</Text>
          </Flex>
        );
      })}
    </Box>

    {/* Footer pinned to bottom */}
    <Flex flexDirection={"column"} justify="flex-start" alignItems={"flex-start"} gap={2} mt="auto" pt={4}>
        {footer.map((record, index) => {
        const [key, value] = Object.entries(record)[0];
        console.log(key);
        console.log(value);
        
        return (
          <Flex flexDirection={"row"} key={index} justifyContent="space-between" alignContent={"space-between"} w={"100%"} >
            <Text fontWeight={600} color="#232323" >{key}</Text>
            <Text fontWeight={600} color="#232323">{value}</Text>
          </Flex>
        );
      })}
    </Flex>
  </Flex>
</Box>

    );
};

export default DashboardCard;
