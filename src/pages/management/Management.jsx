import { Box, Grid, GridItem, Icon, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import {
  FaCar,
  FaUser,
  FaFileInvoiceDollar,
  FaClipboardList,
  FaMoneyCheckAlt,
} from "react-icons/fa";
import { MdPendingActions } from "react-icons/md";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";

const Management = () => {
  const cardData = [
    {
      id: 1,
      title: "Vehicle Segment",
      icon: FaCar,
      link: "/management/vehicles",
      bgColor: "#FFF5D9",
      color: "#FFBB38",
    },
    {
      id: 2,
      title: "Customer",
      icon: FaUser,
      link: "/management/customer",
      bgColor: "#E7EDFF",
      color: "#396AFF",
    },
    {
      id: 3,
      title: "Taxes",
      icon: FaFileInvoiceDollar,
      link: "/management/taxes",
      bgColor: "#FFE0EB",
      color: "#FF82AC",
    },
    {
      id: 4,
      title: "Custom Booking",
      icon: FaMoneyCheckAlt,
      link: "/management/custom-booking",
      bgColor: "#DCFAF8",
      color: "#00B69B",
    },
    {
      id: 5,
      title: "Packages",
      icon: FaClipboardList,
      link: "/management/packages",
      bgColor: "#E7EDFF",
      color: "#396AFF",
    },
    // {
    //   id: 5,
    //   title: "PENDING REQUESTS",
    //   icon: MdPendingActions,
    //   link: "/management/pending-requests",
    //   bgColor: "#ffe9e2",
    //   color: "#ff8542",
    // },
  ];

  return (
    <Box px={4} py={6}>
      <BreadCrumbMaker
        items={[
          { link: "/", title: "Dashboard" },
          { link: "/management", title: "Management", on: true },
        ]}
      />
      <Grid
        templateColumns={{
          base: "repeat(1, 1fr)",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
        }}
        gap={6}
      >
        {cardData.map((card) => (
          <GridItem key={card.id}>
            <Link to={card.link}>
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
                bg={card.bgColor}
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
                  <Icon as={card.icon} boxSize={6} color={card.color}  />
                </Box>
                <Text fontSize="16px" fontWeight="semibold" color="gray.500">
                  {card.title}
                </Text>
              </Box>
            </Link>
          </GridItem>
        ))}
      </Grid>
    </Box>
  );
};

export default Management;
