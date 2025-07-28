import { Box, Flex, Image } from "@chakra-ui/react";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";
import { useRef, useState } from "react";
import Form from "./Form";
import { useNavigate } from "react-router-dom";

const AddLead = () => {
  const [data, setData] = useState();
  const navigate = useNavigate();
  const formRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();
    const formElements = formRef.current.elements;
    const formData = {};

    for (let element of formElements) {
      if (element.name === "tripType") {
        formData[element.name] = data?.tripType || "RT";
      } else if (element.name) {
        formData[element.name] = element.value;
      }
    }
    console.log(formData);
    
    const queryString = new URLSearchParams(formData).toString();
    navigate(`/bookings/lead/results?${queryString}`);
  };
  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/bookings", title: "Leads" },
          { link: "/bookings/lead", title: "Add Booking", on: true },
        ]}
      />
      <Flex
        justifyContent="space-between"
        alignItems="normal"
        minH={"30vh"}
        // maxH={"500px"}
        gap={2}
        flexDir={{ base: "column", md: "row" }}
      >
        <Box w={{ base: "100%", md: "65%" }} >
          <Form
            data={data}
            handleSubmit={handleSubmit}
            setData={setData}
            formRef={formRef}
          />
        </Box>
        <Box w={{ base: "100%", md: "40%" }} h={"100%"} mt={{ base: 4, md: 0 }}>
          <Image
            src="/Maskgroup.png"
            w={"100%"}
            h={"100%"}
            maxH={"150px"}
            scale={125}
          />
          <Image
            src="/Maskgroup1.png"
            w={"100%"}
            h={"100%"}
            maxH={"150px"}
            scale={125}
          />
        </Box>
      </Flex>
    </Box>
  );
};

export default AddLead;
