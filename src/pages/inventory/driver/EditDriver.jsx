import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import Form from "./Form";
import { useEffect, useRef, useState } from "react";
import {
  getDriverDetails,
  updateDriverDetails,
} from "../../../actions/inventory/driver.action";
import { useNavigate, useParams } from "react-router-dom";

const EditDriver = () => {
  const [data, setData] = useState();
  const formRef = useRef();
  const params = useParams();
  const toast = useToast();
  const navigation = useNavigate();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      let id = params.id;
      let myformData = new FormData(formRef.current);

      // Append additional fields
      myformData.set("licenseHillEndorsement", data.licenseHillEndorsement);
      myformData.set("isVerified", data.isVerified);

      // Await the API call
      await updateDriverDetails(id, myformData);

      toast({
        title: "Success",
        description: "Driver updated successfully",
        status: "success",
        duration: 5000,
        isClosable: true,
      });

      localStorage.removeItem("AddDriverFormDraft");
      navigation("/inventory/driver");
    } catch (error) {
      console.error("Error updating driver:", error);

      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to update driver",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const loadDetails = async () => {
    try {
      let id = params.id;
      const { data } = await getDriverDetails(id);
      setData(data);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };
  useEffect(() => {
    loadDetails();
  }, []);
  return (
    <Box w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <BreadCrumbMaker
        items={[
          { link: "", title: "Inventory" },
          {
            link: "/inventory/vendor",
            title: "Vendor",
          },
          {
            link: "/inventory/vendor/edit",
            title: "Edit Vendor",
            on: true,
          }
        ]}
      />
      <Form
        data={data}
        setData={setData}
        handleSubmit={handleSubmit}
        formRef={formRef}
      />
    </Box>
  );
};

export default EditDriver;
