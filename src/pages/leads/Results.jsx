import { useEffect, useState } from "react";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";
import { FaRegUser } from "react-icons/fa6";
import { BsSuitcase } from "react-icons/bs";
import {
  Badge,
  Box,
  Button,
  Flex,
  FormLabel,
  Heading,
  Image,
  Input,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import { fetchVehicleForBookingResults } from "../../actions/lead.actions";
import { Loading } from "../../components/Loading";
import InputWithSuggestionSimple from "../../components/InputWithSuggestionSimple";
import LocalRentalOptions from "../../components/LocalRentalPlan";
import moment from "moment-timezone";

const Results = () => {
  const [formData, setFormData] = useState({
    tripType: "",
    from: "",
    to: "",
    pickupDate: "",
    pickupTime: "",
    returnDate: "",
    localRentalTime: 4,
    localRentalDistance: 40,
  });

  let [meta, setMeta] = useState({ distance: "", time: "" });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jsonData] = useState([]);

  const getResults = async (body) => {
    try {
      let response = await fetchVehicleForBookingResults(body);
      setResults(response.data || []); //for vehicles
      setMeta(response.meta);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Function to get the nearest 15-minute time slot
  function getNearest15MinuteTime() {
    let now = moment().local().add(30, "minutes");
    let minutes = Math.ceil(now.minutes() / 15) * 15;

    if (minutes === 60) {
      now.add(1, "hour");
      minutes = 0;
    }

    return now.format(`HH:${String(minutes).padStart(2, "0")}`);
  }

  // Generate available time slots in 15-minute intervals
  function generateTimeSlots() {
    const times = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 15) {
        times.push(
          `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
        );
      }
    }
    return times;
  }

  const handleUpdateValues = (e) => {
    const formDataObject = new FormData(e.target);
    if (formData.tripType == "LR") {
      formDataObject.append(
        "localRentalDistance",
        formData.localRentalDistance
      );
      formDataObject.append("localRentalTime", formData.localRentalTime);
    }
    const updatedFormData = Object.fromEntries(formDataObject.entries());
    setFormData(updatedFormData);
    const urlParams = new URLSearchParams(window.location.search);
    Object.entries(updatedFormData).forEach(([key, value]) => {
      urlParams.set(key, value);
    });
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${urlParams.toString()}`
    );
    // window.location.reload();
    setResults([]);
    getResults(updatedFormData);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newData = { ...formData, [name]: value };

    if (name === "pickupDate") {
      // Convert values to IST
      const pickupdateIST = moment.tz(value, "YYYY-MM-DD", "Asia/Kolkata");
      const returndateIST = moment.tz(
        formData.returnDate,
        "YYYY-MM-DD",
        "Asia/Kolkata"
      );
      const todayIST = moment().tz("Asia/Kolkata").format("YYYY-MM-DD");

      // Auto-update dependent fields
      if (pickupdateIST.isAfter(returndateIST)) {
        newData.returnDate = ""; // Reset return date if invalid
      }

      if (pickupdateIST.format("YYYY-MM-DD") === todayIST) {
        newData.pickupTime = getNearest15MinuteTime(); // Reset pickup time if today
      }
    }

    if (
      name === "returnDate" &&
      moment
        .tz(value, "YYYY-MM-DD", "Asia/Kolkata")
        .isBefore(moment.tz(formData.pickupDate, "YYYY-MM-DD", "Asia/Kolkata"))
    ) {
      return; // Ignore invalid return date selection
    }

    setFormData(newData);
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tripType = urlParams.get("tripType") || "Outstation";
    const from = urlParams.get("from") || "Delhi";
    const to = urlParams.get("to") || "Mumbai";
    const pickupDate = urlParams.get("pickupdate") || "2024-10-08";
    const pickupTime = urlParams.get("pickuptime") || "07:00";
    const returnDate = urlParams.get("returndate") || "";
    const airportTripType = urlParams.get("airportTripType") || "";

    // Update form data
    setFormData({
      tripType,
      from,
      to,
      pickupDate,
      pickupTime,
      returnDate,
      airportTripType,
    });

    // Fetch results using these params
    getResults({
      tripType,
      from,
      to,
      pickupDate,
      pickupTime,
      returnDate,
    });
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <VStack px={4} py={6} gap={4} alignItems={"flex-start"}>
      <Flex
        justifyContent={{ base: "center", md: "space-between" }}
        alignItems={{ base: "flex-start", md: "center" }}
        flexDir={{ base: "column", md: "row" }}
      >
        <BreadCrumbMaker
          items={[
            { link: "/", title: "Dashboard" },
            { link: "/bookings", title: "Leads" },
            { link: "/leads", title: "Search" },
            { link: "/", title: "Result", on: true },
          ]}
        />
      </Flex>

      <Flex
        p={3}
        bg="white"
        borderRadius="md"
        shadow="sm"
        display="flex"
        alignItems="center"
        justifyContent="flex-start"
        w="100%"
        gap={6}
      >
        {formData.tripType == "LR" ? (
          <LocalRentalOptions setter={setFormData} />
        ) : (
          <>
            <Flex alignItems="center" gap={2} borderRadius={0}>
              <Text fontWeight="bold" fontSize="lg" color="gray.600">
                Approx Distance:
              </Text>
              <Text fontSize="lg" color="blue.500">
                {meta?.distance || "0"} km
              </Text>
            </Flex>
            <Flex alignItems="center" gap={2}>
              <Text fontWeight="bold" fontSize="lg" color="gray.600">
                Approx Duration:
              </Text>
              <Text fontSize="lg" color="blue.500">
                {meta?.time || "0 hr"}
              </Text>
            </Flex>
          </>
        )}
      </Flex>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleUpdateValues(e);
        }}
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: "1rem",
          borderRadius: "0",
          padding: "1rem",
          backgroundColor: "white",
          width: "100%",
          flexWrap: "wrap",
        }}
      >
        {/* Trip Type */}
        <Box>
          <FormLabel fontSize="sm" fontWeight="bold">
            Trip Type
          </FormLabel>
          <Input value={formData.tripType} name="tripType" isReadOnly />
        </Box>

        {formData.tripType == "AT" && (
          <Box>
            <FormLabel htmlFor="airportTripType">Trip</FormLabel>
            <Select
              name="airportTripType"
              value={formData.airportTripType || "PFA"}
              onChange={handleInputChange}
            >
              <option value="PFA">Pickup From Airport</option>
              <option value="DTA">Drop At Airport</option>
            </Select>
          </Box>
        )}

        {/* From */}
        <Box>
          <FormLabel fontSize="sm" fontWeight="bold">
            {formData.tripType == "LR" ? "City" : "From"}
          </FormLabel>
          <InputWithSuggestionSimple
            value={formData.from}
            data={jsonData}
            placeholder={"From"}
            name={"from"}
            filter={
              formData.airportTripType == "PFA"
                ? "airport"
                : formData.airportTripType == "DTA"
                ? "address"
                : "cities"
            }
            tripType={formData.tripType || "AT"}
          />
        </Box>

        {/* To */}
        {formData.tripType != "LR" && (
          <Box>
            <FormLabel fontSize="sm" fontWeight="bold">
              To
            </FormLabel>
            <InputWithSuggestionSimple
              value={formData.to}
              data={jsonData}
              placeholder={"To"}
              name={"to"}
              filter={
                formData.airportTripType == "PFA"
                  ? "address"
                  : formData.airportTripType == "DTA"
                  ? "airport"
                  : "cities"
              }
              tripType={formData.tripType || "AT"}
            />
          </Box>
        )}

        {/* Pickup Date */}
        <Box>
          <FormLabel fontSize="sm" fontWeight="bold">
            Pickup Date
          </FormLabel>
          <Input
            type="date"
            name="pickupDate"
            value={formData.pickupDate}
            min={new Date().toISOString().split("T")[0]} // Cannot be before today
            max={formData.returnDate || undefined} // Max return date if applicable
            onChange={handleInputChange}
          />
        </Box>

        {/* Pickup Time */}
        <Box>
          <FormLabel fontSize="sm" fontWeight="bold">
            Time
          </FormLabel>
          <Select
            name="pickupTime"
            value={formData.pickupTime}
            onChange={handleInputChange}
          >
            {generateTimeSlots().map((time) => {
              // Restrict past time selection if pickup is today
              if (
                formData.pickupDate ===
                  new Date().toISOString().split("T")[0] &&
                time < getNearest15MinuteTime()
              ) {
                return null;
              }
              return (
                <option key={time} value={time}>
                  {time}
                </option>
              );
            })}
          </Select>
        </Box>

        {/* Return Date (Only for Round Trip) */}
        {formData.tripType === "RT" && (
          <Box>
            <FormLabel fontSize="sm" fontWeight="bold">
              Return Date
            </FormLabel>
            <Input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              min={formData.pickupDate} // Cannot be before pickup date
              onChange={handleInputChange}
            />
          </Box>
        )}

        {/* Update Button */}
        <Button type="submit" colorScheme="blue" size="md">
          Update
        </Button>
      </form>

      {/* Results Section */}
      <Box px={6} py={8} bg={"white"} borderRadius={0} w={"100%"}>
        {results.length > 0 ? (
          results.map((pkg) => (
            <Box
              key={pkg?.id}
              border="2px"
              borderColor="gray.200"
              p={4}
              shadow="sm"
              bg={"white"}
              mb={4}
            >
              <Flex
                alignItems="center"
                justifyContent="space-between"
                borderBottomWidth={{ base: "0", md: "2px" }}
                borderBottomColor={{ base: "transparent", md: "gray.200" }}
              >
                <Flex
                  gap={4}
                  flexDirection={{ base: "column", md: "row" }}
                  mb={4}
                  alignItems={{ base: "stretch", md: "center" }}
                >
                  <Image
                    src={
                      pkg?.images?.length > 0
                        ? pkg?.images?.[0]
                        : "https://placehold.co/150x100"
                    }
                    alt={pkg?.vehicleType}
                    w="150px"
                    h="100px"
                    rounded="md"
                  />
                  <VStack alignItems={"stretch"}>
                    <Heading fontSize="md" mb={1}>
                      {pkg?.segmentName}
                    </Heading>
                    <Flex
                      justifyContent={"space-between"}
                      alignItems={"center"}
                      gap={3}
                      flexWrap={"wrap"}
                    >
                      <Badge variant="subtle" colorScheme="orange" size={"sm"}>
                        {pkg?.vehicleType || "Economy"}
                      </Badge>
                      <Flex justifyContent={"center"} alignItems={"center"}>
                        <FaRegUser />
                        <Text fontSize={"small"}>{pkg?.seats} Seats</Text>
                      </Flex>
                      <Flex justifyContent={"center"} alignItems={"center"} s>
                        <BsSuitcase />
                        <Text fontSize={"small"}>
                          {pkg?.capacity || 0} kl Lauggage
                        </Text>
                      </Flex>
                      <Flex
                        justifyContent={"center"}
                        alignItems={"center"}
                        gap={1}
                      >
                        <b style={{ fontSize: "small" }}>
                          {pkg?.includedKm || 0} km
                        </b>
                        <span style={{ fontSize: "small" }}>included</span>
                      </Flex>
                      <Flex
                        justifyContent={"center"}
                        alignItems={"center"}
                        gap={1}
                      >
                        <b style={{ fontSize: "small" }}>
                          {/* 5% (₹{pkg?.totalGST || 0}) GST */}
                          5% GST
                        </b>
                        <span style={{ fontSize: "small" }}>included</span>
                      </Flex>
                    </Flex>
                  </VStack>
                </Flex>
              </Flex>

              <Flex justifyContent={"space-between"} flexWrap={"wrap"}>
                <Box fontSize={"small"} p={2}>
                  <Text fontWeight={"bold"} mb={3}>
                    Features
                  </Text>
                  {pkg?.amenities?.map((feat, index) => (
                    <p key={index}>- {feat}</p>
                  ))}
                </Box>
                <Box
                  p={2}
                  display="flex"
                  flexDirection="column"
                  alignItems={{ base: "flex-start", sm: "flex-end" }}
                  justifyContent="flex-end"
                >
                  <Heading textAlign={{ base: "start", sm: "end" }}>
                    ₹{pkg?.fare}
                  </Heading>
                  <Text textAlign={{ base: "start", sm: "end" }} fontSize="sm">
                    {pkg?.tollTax
                      ? `₹${pkg.tollTax} Toll Tax Extra`
                      : "Toll Tax Extra"}
                  </Text>
                  <Flex gap={2} mt={4}>
                    <Button borderRadius={0} size={"md"}>
                      Custom Booking
                    </Button>
                    <Button borderRadius={0} size={"md"}>
                      Book Now
                    </Button>
                  </Flex>
                </Box>
              </Flex>
            </Box>
          ))
        ) : (
          <Text>No results found.</Text>
        )}
      </Box>
    </VStack>
  );
};

export default Results;
