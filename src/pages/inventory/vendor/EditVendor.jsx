import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import Form from "./Form";
import { useEffect, useRef, useState } from "react";
import {
  getVendorDetails,
  updateVendorDetails,
} from "../../../actions/inventory/vendor.action";
import { useParams } from "react-router-dom";

const EditVendor = () => {
  const [data, setData] = useState();
  const params = useParams();
  const toast = useToast();
  const [vendorContacts, setVendorContacts] = useState([
    {
      name: "",
      mobile: "",
      email: "",
    },
  ]);

  const formRef = useRef();
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      let id = params.id;
      let myformData = new FormData(formRef.current);

      let imgFields = [
        "aadhaarCardBack",
        "aadhaarCardFront",
        "panCardFront",
        "panCardBack",
      ];

      for (let field of imgFields) {
        let fileInput = formRef.current[field];
        if (fileInput && fileInput.files.length > 0) {
          let file = fileInput.files[0];
          myformData.set(field, file);
        } else {
          console.warn(`No file selected for ${field}, skipping.`);
        }
      }

      myformData.append("vendorContacts", JSON.stringify(vendorContacts));

      let res = await updateVendorDetails(id, myformData);
      console.log(res);
    } catch (error) {
      console.error("Error creating vendor:", error);
    }
  };

  const loadDetails = async () => {
    try {
      let id = params.id;
      const { data } = await getVendorDetails(id);
      setData(data);
      if (data?.vendorContacts?.length > 0)
        setVendorContacts(data.vendorContacts);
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
          },
        ]}
      />
      <Form
        data={data}
        setData={setData}
        vendorContacts={vendorContacts}
        setVendorContacts={setVendorContacts}
        handleSubmit={handleSubmit}
        formRef={formRef}
      />
    </Box>
  );
};

export default EditVendor;
