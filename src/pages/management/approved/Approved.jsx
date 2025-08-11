import { Flex, Stack } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";

const Approved = () => {
  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <Flex justifyContent={"space-between"} alignItems={"center"} mb={0}>
        <BreadCrumbMaker
          items={[
            { link: "", title: "Management" },
            {
              link: "/management/approved",
              title: "Approved",
              on: true,
            },
          ]}
        />
      </Flex>
    </Stack>
  );
};

export default Approved;
