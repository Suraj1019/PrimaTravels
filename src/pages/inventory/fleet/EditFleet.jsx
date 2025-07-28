/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import Form from "./Form";
import { useNavigate, useParams } from "react-router-dom";
import {
  getFleetDetails,
  updateFleetDetails,
} from "../../../actions/inventory/fleet.action";

const EditFleet = () => {
  const [formDataObj, setFormDataObj] = useState(null);
  const formRef = useRef(null);
  const toast = useToast();
  const navigator = useNavigate();
  const params = useParams();

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const form = formRef.current;
      const formData = new FormData(form);
      formData.set("ownerId", formDataObj.ownerId);
      const { id } = params;
      console.log(formData);
      for (let [key, value] of formData.entries()) {
          console.log(`${key}:`, value);
      }
      
      let res = await updateFleetDetails(id, formData);
      if (res.success) {
        toast({
          title: "Success",
          description: "Fleet updated successfully",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        localStorage.removeItem("AddFleetFormDraft");
        navigator("/inventory/fleet");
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

  const loadData = async () => {
    try {
      const { id } = params;
      const { data } = await getFleetDetails(id);
      setFormDataObj(data);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Error while fetching fleet details",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      return null;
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

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Box px={6} py={8}>
      <BreadCrumbMaker
        items={[
          { link: "", title: "Inventory" },
          { link: "/inventory/fleet", title: "Fleet" },
          {
            link: "/inventory/fleet/Edit",
            title: "Edit Fleet",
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

export default EditFleet;
