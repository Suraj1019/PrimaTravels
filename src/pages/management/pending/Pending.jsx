import { Box, Flex, Grid, GridItem, Icon, Stack, Text } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { FiUsers } from "react-icons/fi";
import { LuCar } from "react-icons/lu";

const Pending = () => {
  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <Flex justifyContent={"space-between"} alignItems={"center"} mb={0}>
        <BreadCrumbMaker
          items={[
            { link: "", title: "Management" },
            {
              link: "/management/pending",
              title: "Pending",
              on: true,
            },
          ]}
        />
      </Flex>
      <Box my="0">
        <Grid
          gridGap={6}
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, minmax(250px, 1fr))",
          }}
        >
          <GridItem key="Upcoming">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#FFF5D9"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={FiUsers} boxSize={6} color={"#FFBB38"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">
                  Pending Applicaion
                </Text>
                <Text fontSize="25px" fontWeight={600}>
                  {50}
                </Text>
              </Flex>
            </Box>
          </GridItem>
          <GridItem key="Confirm">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#E7EDFF"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={LuCar} boxSize={6} color={"#396AFF"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">
                  Approved Application
                </Text>
                <Text fontSize="25px">{120}</Text>
              </Flex>
            </Box>
          </GridItem>
          <GridItem key="Ongoing">
            <Box
              bg="white"
              p={4}
              rounded="md"
              // shadow="md"
              textAlign="center"
              display="flex"
              flexDirection="row"
              justifyContent="flex-start"
              // justifyContent="center"
              alignItems="center"
              h="120px"
              gap={2}
              borderRadius="3xl"
            >
              <Box
                bg={"#FFE0EB"}
                w={18}
                h={18}
                p={30}
                mx={4}
                // mb={4}
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
              >
                <Icon as={LuCar} boxSize={6} color={"#FF82AC"} />
              </Box>
              <Flex flexDirection={"column"} alignItems={"flex-start"}>
                <Text fontSize="16px" color="#718EBF">
                  Reject Application
                </Text>
                <Text fontSize="25px">{10}</Text>
              </Flex>
            </Box>
          </GridItem>
        </Grid>
      </Box>
    </Stack>
  );
};

export default Pending;
