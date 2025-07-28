import { Box } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import Form from "./Form";
import { useRef, useState } from "react";
import { createNewVendor } from "../../../actions/inventory/vendor.action";

const AddVendor = () => {
  const [data, setData] = useState();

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
      let myformData = new FormData(formRef.current);
      let imgFileds = [
        "aadhaarCardBack",
        "aadhaarCardFront",
        "panCardFront",
        "panCardBack",
      ];
      for (let field of imgFileds) {
        if (myformData.has(field)) {
          console.log("Yes it has values");
          myformData.delete(field);
          let file = formRef.current[field].files[0];
          myformData.append(field, file);
        } else {
          console.error(`No file selected for ${field}`);
        }
      }

      myformData.append("vendorContacts", JSON.stringify(vendorContacts));
      let res = await createNewVendor(myformData);
      console.log(res);
    } catch (error) {
      console.error("Error creating vendor:", error);
    }
  };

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
            link: "/inventory/vendor/add",
            title: "Add Vendor",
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

export default AddVendor;
