import { useEffect, useRef, useState } from "react";
import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import Form from "./Form";
// import { useNavigate } from "react-router-dom";
import { createNewFleet } from "../../../actions/inventory/fleet.action";

const AddFleet = () => {
  const [formDataObj, setFormDataObj] = useState({
    // Vehicle Information
    vehicleType: "",
    model: "",
    manufacturer: "",
    year: "",
    regEndDate: "",
    vehicleColor: "",
    seatingCapacity: "",
    fuelType: "",
    gpsTracking: false,
    vehicleLocationCity: "",
    vehicleLocationState: "",

    // Vehicle Documents
    registrationNumber: "",
    registrationFront: "",
    registrationBack: "",
    insuranceProvider: "",
    policyNumber: "",
    insuranceExpiryDate: "",
    insuranceImage: "",
    fitnessEndDate: "",
    fitnessCertificate: "",
    pucEndDate: "",
    pucCertificate: "",
    permitEndDate: "",
    permitCertificate: "",
    taxPaidTillDate: "",
    taxDocument: "",
    vehicleImage: "",
    vehicleNumber: "",

    // Ownership Details
    ownerType: "vendor",
    ownerId: "",

    // Service Details
    lastServiceDate: "",
    serviceMileage: "",
    nextServiceMileage: "10000",
    serviceType: "",
    serviceFrom: "",
    partsRequired: "",
    materialRequired: "",
    serviceComments: "",

    // Status
    operationalStatus: "",
    administrativeStatus: "",
  });
  const formRef = useRef(null);
  const toast = useToast();
  // const navigator = useNavigate();

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const form = formRef.current;
      const formData = new FormData(form);
      console.log(formData);

      formData.set("ownerId", formDataObj.ownerId);
      let res = await createNewFleet(formData);
      if (res.success) {
        toast({
          title: "Success",
          description: "New fleet is added",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        localStorage.removeItem("AddFleetFormDraft");
        navigator("/management/fleet");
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
    const savedDraft = localStorage.getItem("AddFleetFormDraft");
    if (savedDraft) {
      setFormDataObj(JSON.parse(savedDraft));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("AddFleetFormDraft", JSON.stringify(formDataObj));
  }, [formDataObj]);

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "", title: "Inventory" },
          { link: "/inventory/fleet", title: "Fleet" },
          {
            link: "/inventory/fleet/add",
            title: "Add Fleet",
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

export default AddFleet;
