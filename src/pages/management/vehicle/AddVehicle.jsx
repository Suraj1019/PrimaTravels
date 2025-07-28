import { useEffect, useRef, useState } from "react";
import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { postNewVehicleSegment } from "../../../actions/management.action";
import Form from "./Form";
import { useNavigate } from "react-router-dom";

const AddVehicle = () => {
  const formRef = useRef(null);
  const toast = useToast();
  const navigator = useNavigate();
  const [formDataObj, setFormDataObj] = useState({
    segmentName: "",
    description: "",
    images: [],
    vehicleTypes: "",
    passengerCapacity: 0,
    luggageCapacity: 0,
    fuelTypes: [],
    amenities: [],
    status: "",
    availability: false,
  });

  const handleSubmit = async (
    event,
    localRentals,
    outStationOneWay,
    outStationRoundTrip,
    airportTransfer,
    premium,
    discount,
    surcharges
  ) => {
    try {
      event.preventDefault();
      const formData = new FormData();

      Object.entries(formDataObj).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else if (value instanceof File || value instanceof Blob) {
          formData.append(key, value);
        } else {
          formData.append(key, value);
        }
      });

      let pricing = {
        outstationOneWay: outStationOneWay,
        outstationRoundTrip: outStationRoundTrip,
        airportTransfer: airportTransfer,
        localRental: localRentals,
      };

      formData.append("pricingInfo", JSON.stringify(pricing));
      formData.append("premiumInfo", JSON.stringify(premium));
      formData.append("discountInfo", JSON.stringify(discount));
      formData.append("surchargesInfo", JSON.stringify(surcharges));

      let res = await postNewVehicleSegment(formData);
      if (res?.success) {
        toast({
          title: "Success",
          description: "New vehicle segment is added",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        // localStorage.removeItem("VehicleSegmentFormDraft");
        navigator("/management/vehicles");
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Something went wrong",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  useEffect(() => {
    const savedDraft = localStorage.getItem("VehicleSegmentFormDraft");
    if (savedDraft) {
      setFormDataObj(JSON.parse(savedDraft));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "VehicleSegmentFormDraft",
      JSON.stringify(formDataObj)
    );
  }, [formDataObj]);

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/management", title: "Management" },
          { link: "/management/vehicles", title: "Vehicles" },
          {
            link: "/management/vehicles/create",
            title: "Add Vehicle",
            on: true,
          },
        ]}
      />
      <Form
        data={formDataObj}
        setData={setFormDataObj}
        handleSubmit={handleSubmit}
        formRef={formRef}
      />
    </Box>
  );
};

export default AddVehicle;
