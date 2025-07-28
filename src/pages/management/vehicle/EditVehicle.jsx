import { useEffect, useRef, useState } from "react";
import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import {
  editAVehicleSegment,
  fetchOneVehicleSegment,
} from "../../../actions/management.action";
import Form from "./Form";
import { useNavigate, useParams } from "react-router-dom";
import { isArray } from "highcharts";

const EditVehicle = () => {
  const [data, setData] = useState(false);
  const formRef = useRef(null);
  const toast = useToast();
  const navigator = useNavigate();
  const params = useParams();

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
      Object.entries(data).forEach(([key, value]) => {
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
      let amenities;
      try {
        amenities = JSON.parse(formData.get("amenities"));
      } catch (error) {
        console.error(error);
        amenities = formData.get("amenities");
      }

      if (isArray(amenities)) {
        let amenitiesStr = amenities.join(",") || "";
        formData.set("amenities", amenitiesStr);
      }

      let res = await editAVehicleSegment(formData, data?._id);
      if (res.success) {
        toast({
          title: "Success",
          description: "Vehicle segment is updated",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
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
    const id = params.id;
    if (!id) {
      toast({
        title: "Error",
        description: "Something went wrong",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
    fetchOneVehicleSegment(id)
      .then((res) => {
        setData(res?.data);
      })
      .catch((err) => {
        console.error(err);
        toast({
          title: "Error",
          description: "Something went wrong while fetching the data",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      });
  }, []);

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/management", title: "Management" },
          { link: "/management/vehicles", title: "Vehicles" },
          {
            link: "/management/vehicles/edit",
            title: "Edit Vehicle",
            on: true,
          },
        ]}
      />
      <Form
        data={data}
        handleSubmit={handleSubmit}
        setData={setData}
        formRef={formRef}
      />
    </Box>
  );
};

export default EditVehicle;
