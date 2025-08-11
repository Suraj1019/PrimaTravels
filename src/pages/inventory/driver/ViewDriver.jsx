import { Flex, Stack } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";

const ViewDriver = () => {
  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <Flex justifyContent={"space-between"} alignItems={"center"}>
        <BreadCrumbMaker
          items={[
            { link: "", title: "Inventory" },
            { link: "/inventory/driver", title: "Driver" },
            {
              link: "/inventory/driver/view",
              title: "View",
              on: true,
            },
          ]}
        />
      </Flex>
    </Stack>
  );
};

export default ViewDriver;
