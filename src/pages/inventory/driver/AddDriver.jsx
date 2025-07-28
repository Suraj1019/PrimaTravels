import { Box } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import Form from "./Form";
import { useEffect, useRef, useState } from "react";
import { createNewDriver } from "../../../actions/inventory/driver.action";

const AddDriver = () => {
  const [data, setData] = useState();
  const formRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();
    let myformData = new FormData(formRef.current);
    let data = createNewDriver(myformData);
    console.log(data);
  };

  useEffect(() => {
    const savedDraft = localStorage.getItem("AddDriverFormDraft");
    if (savedDraft) {
      setData(JSON.parse(savedDraft));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("AddDriverFormDraft", JSON.stringify(data));
  }, [data]);

  return (
    <Box w={"100%"} justifyContent={"center"} spacing={10} p={6}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "", title: "Inventory" },
          {
            link: "/inventory/driver",
            title: "Driver",
          },
          {
            link: "/inventory/driver/add",
            title: "Add Driver",
            on: true,
          },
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

export default AddDriver;
