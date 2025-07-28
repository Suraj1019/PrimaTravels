import { useEffect, useState } from "react";
import {
  Grid,
  Stack,
  useToast,
  Heading,
  Box,
  GridItem,
} from "@chakra-ui/react";
import { getDashboardData } from "../../actions/dashboard.action";
import { DashboardSkeleton } from "../../Skeletons/DashboardSkeleton";
import { DashboardTotalCount } from "../../components/DashboardTotalCount";
import { FiUsers } from "react-icons/fi";
import { IoBicycle } from "react-icons/io5";
import { LuCar } from "react-icons/lu";
import { Unauthorized } from "../../components/Unauthorized";
import DashboardCard from "../../components/DashboardCard";

const Home = () => {
  const toast = useToast();
  const [data, setData] = useState({});
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState();
  const [loginType, setLoginType] = useState("admin");
  const agent = [
    "Lead",
    "Lead Follow-Up",
    "Performance Leads",
    "Cab Booking",
    "Upcoming Trips",
    "Performance: Cab Booking",
    "Tour Package",
    "Upcoming Tours",
    "Performance: Tour Package",
  ];
  let agentData = {
    Lead: [
      { "Assigned To Me": "200" },
      { "Assigned To Others": "420" },
      { Unassigned: "420" },
    ],
    "Lead Follow-Up": [
      { "6 hours": "200" },
      { Tommorrow: "420" },
      { "In Week": "420" },
      { "In Month": "420" },
    ],
    "Performance Leads": [
      { "Total Leads": "200" },
      { Converted: "420" },
      { "Not Converted": "420" },
      { Target: "420" },
    ],
    "Cab Booking": [
      { "Assigned To Me": "200" },
      { "Assigned To Others": "420" },
      { "In Progress": "420" },
      { Unassigned: "420" },
    ],
    "Upcoming Trips": [
      { "5-4 hours": "200" },
      { Tomorrow: "420" },
      { "In Week": "420" },
      { "In Month": "420" },
    ],
    "Performance: Cab Booking": [
      { "New Booking": "200" },
      { "Pre-Booking": "420" },
      { Rescheduled: "420" },
    ],
    "Tour Package": [
      { "Assigned To Me": "200" },
      { "Assigned To Others": "420" },
      { "In Progress": "420" },
      { Unassigned: "420" },
    ],
    "Upcoming Tours": [
      { "5-4 hours": "200" },
      { Tomorrow: "420" },
      { "In Week": "420" },
      { "In Month": "420" },
    ],
    "Performance: Tour Package": [
      { "New Booking": "200" },
      { "Pre-Booking": "420" },
      { Rescheduled: "420" },
    ],
  };
  let agentFooter = {
    Lead: [{ Total: "" }, { "Conversion Ratio": "" }],
    "Lead Follow-Up": [{ Total: "" }],
    "Performance Leads": [
      { "Lead Conversion Ratio": "" },
      { "Cancellation Ratio": "" },
    ],
    "Cab Booking": [{ Total: "" }],
    "Upcoming Trips": [{ Total: "" }],
    "Performance: Cab Booking": [
      { Total: "" },
      { Cancelled: "" },
      { "Cancellation Ratio": "" },
    ],
    "Tour Package": [{ Total: "" }],
    "Upcoming Tours": [{ Total: "" }],
    "Performance: Tour Package": [
      { Total: "" },
      { "Conversion Ratio": "" },
      { Cancelled: "" },
      { "Cancellation Ratio": "" },
    ],
  };

  let admin = [
    "Lead",
    "Cab Bookings",
    "Tour Booking",
    "Vehicle Compliance",
    "Customer Statistics",
    "Customer Finance",
    "Operational Efficiency",
  ];
  let adminData = {
    Lead: [
      { "New Leads": "200" },
      { "Pending Follow-up": "420" },
      { "Missed Follow-up": "420" },
      { "To Cab Booking": "420" },
      { "To Tour Booking": "420" },
    ],
    "Cab Bookings": [
      { "New Booking": "200" },
      { "In Progress": "420" },
      { Breakdown: "420" },
      { "Pending Assignment": "420" },
      { Completed: "420" },
    ],
    "Tour Booking": [
      { Confirmed: "200" },
      { "In Progress": "420" },
      { Rescheduled: "420" },
      { "Pending Assignment": "420" },
      { Completed: "420" },
    ],
    "Vehicle Compliance": [
      { "Due Service": "200" },
      { "Expired Documents": "420" },
    ],
    "Customer Statistics": [
      { "No. of New Customers": "200" },
      { "Returning Customers": "420" },
      { "Top Booking Locations": "420" },
      { "Top Routes": "420" },
      { "Customer Rating": "420" },
    ],
    "Customer Finance": [
      { Revenue: "200" },
      { "Pending Payment": "420" },
      { "Refund Requests": "420" },
      { "Payment Failures": "420" },
      { Disputes: "420" },
      { "Cancelled Payment": "420" },
    ],
    "Operational Efficiency": [
      { "Delay Pickups": "200" },
      { "% of on-time pickups": "420" },
      { "Driver Complaints": "420" },
      { "Fleet Complaints": "420" },
    ],
  };
  let adminFooter = {
    Lead: [{ Total: "" }, { "Conversion Ratio": "" }],
    "Cab Bookings": [{ Total: "" }, { "Cancellation Ratio": "" }],
    "Tour Booking": [{ Total: "" }, { "Cancellation Ratio": "" }],
    "Vehicle Compliance": [],
    "Customer Statistics": [{ Total: "" }],
    "Customer Finance": [],
    "Operational Efficiency": [{ Total: "" }],
  };

  let backManager = [
    "Pending Assignments",
    "Trips",
    "Performance: Trips ",
    "Driver: Self",
    "Driver: Vendor",
    "Driver Admin:",
    "Fleet: Self",
    "Fleet: Vendor",
    "Fleet Admin",
  ];
  let backManagerData = {
    "Pending Assignments": [
      { "5 hours": "200" },
      { Today: "420" },
      { Tomorrow: "420" },
      { "In Week": "420" },
    ],
    Trips: [
      { Assigned: "200" },
      { "In Progress": "420" },
      { Breakdown: "420" },
      { Completed: "420" },
    ],
    "Performance: Trips ": [
      { "Assignment Count": "200" },
      { "Missed Assignment": "420" },
      { Escalations: "420" },
    ],
    "Driver: Self": [
      { "On Duty": "200" },
      { Offline: "420" },
      { Idle: "420" },
      { "On Break": "420" },
    ],
    "Driver: Vendor": [
      { "On Duty": "200" },
      { Offline: "420" },
      { Idle: "420" },
      { "On Break": "420" },
    ],
    "Driver Admin:": [
      { Approved: "200" },
      { "Pending Approvalst": "420" },
      { Blacklist: "420" },
      { "On Hold": "420" },
      { "Under Review": "420" },
      { "Unassigned Driver": "420" },
    ],
    "Fleet: Self": [
      { "Active Cabs": "200" },
      { "On Duty": "420" },
      { Idle: "420" },
      { "On Break": "420" },
    ],
    "Fleet: Vendor": [
      { "Active Cabs": "200" },
      { "On Duty": "420" },
      { Idle: "420" },
      { "On Break": "420" },
    ],
    "Fleet Admin": [
      { Approved: "200" },
      { "Pending Approvalst": "420" },
      { Blacklist: "420" },
      { "On Hold": "420" },
      { "Under Review": "420" },
      { "Unassigned Driver": "420" },
    ],
  };
  let backManagerFooter = {
    "Pending Assignments": [{ Total: "" }],
    Trips: [{ Total: "" }, { "Conversion Ratio": "" }],
    "Performance: Trips ": [{ Total: "" }],
    "Driver: Self": [{ Total: "" }],
    "Driver: Vendor": [{ Total: "" }],
    "Driver Admin:": [{ Total: "" }],
    "Fleet: Self": [{ Total: "" }],
    "Fleet: Vendor": [{ Total: "" }],
    "Fleet Admin": [{ Total: "" }],
  };

  let loadData = async () => {
    setFetching(true);
    try {
      let data = await getDashboardData();
      setData(data);
    } catch (error) {
      setError(error.message);
      toast({
        title: "Failed to fetch data!",
        description: error.message,
        status: "error",
        duration: 9000,
      });
    }
    setFetching(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (fetching) return <DashboardSkeleton />;

  if (error === "Unauthorized user") {
    return <Unauthorized />;
  }

  return (
    <Stack w={"100%"} justifyContent={"center"} spacing={10} p={12}>
      {loginType == "agent" && (
        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3,1fr)",
          }}
          // gap={6}
          columnGap={{ base: 1, md: 1, lg: 1 }} // controls horizontal spacing (e.g., 12px)
          rowGap={8}
          mb={6}
        >
          {agent.map((card, index) => (
            <GridItem key={index}>
              <DashboardCard
                label={card}
                data={agentData[card]}
                footer={agentFooter[card]}
              >
                card
              </DashboardCard>
            </GridItem>
          ))}
        </Grid>
      )}
      {loginType == "admin" && (
        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3,1fr)",
          }}
          // gap={6}
          columnGap={{ base: 1, md: 1, lg: 1 }} // controls horizontal spacing (e.g., 12px)
          rowGap={8}
          mb={6}
        >
          {admin.map((card, index) => (
            <GridItem key={index}>
              <DashboardCard
                label={card}
                data={adminData[card]}
                footer={adminFooter[card]}
              >
                card
              </DashboardCard>
            </GridItem>
          ))}
        </Grid>
      )}
      {loginType == "backManager" && (
        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3,1fr)",
          }}
          // gap={6}
          columnGap={{ base: 1, md: 1, lg: 1 }} // controls horizontal spacing (e.g., 12px)
          rowGap={8}
          mb={6}
        >
          {backManager.map((card, index) => (
            <GridItem key={index}>
              <DashboardCard
                label={card}
                data={backManagerData[card]}
                footer={backManagerFooter[card]}
              >
                card
              </DashboardCard>
            </GridItem>
          ))}
        </Grid>
      )}
    </Stack>
  );
};

export default Home;
