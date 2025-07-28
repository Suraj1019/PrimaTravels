import { useEffect, useRef, useState } from "react";
import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { useNavigate, useParams } from "react-router-dom";
import Form from "./Form";
import {
  getOnePackage,
  updatePackage,
} from "../../../actions/management.action";

const EditPackages = () => {
  const [data, setData] = useState({});
  const formRef = useRef(null);
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();

  const handleSubmit = async (payload) => {
    try {
      payload.append("id", id);
      const response = await updatePackage(payload);

      if (response?.success) {
        toast({
          title: "Success",
          description: "Package updated successfully.",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        navigate("/management/packages");
      }
    } catch (error) {
      console.error("Error updating package:", error);
      toast({
        title: "Error",
        description: "Failed to update the package. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  useEffect(() => {
    if (!id) {
      toast({
        title: "Error",
        description: "Package ID is missing.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      navigate("/management/packages");
      return;
    }

    const fetchPackage = async () => {
      try {
        const response = await getOnePackage(id);
        if (response?.data) {
          const journeyData = response.data.journey
            ? JSON.parse(response.data.journey)
            : [];
          setData({ ...response.data, journey: journeyData });
        }
      } catch (error) {
        console.error("Error fetching package data:", error);
        toast({
          title: "Error",
          description: "Failed to fetch package details.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        navigate("/management/packages");
      }
    };

    fetchPackage();
  }, [id, navigate, toast]);

  return (
    <Box p={8} minH="100vh">
      <BreadCrumbMaker
        items={[
          { link: "/", title: "Dashboard" },
          { link: "/management", title: "Management" },
          { link: "/management/packages", title: "Packages" },
          {
            link: `/management/packages/edit/${id}`,
            title: "Edit Package",
            on: true,
          },
        ]}
      />

      <Box bg="white" p={8} borderRadius="md" boxShadow="sm">
        <Form
          data={data}
          setData={setData}
          handleSubmit={handleSubmit}
          formRef={formRef}
          isEditMode={true}
        />
      </Box>
    </Box>
  );
};

export default EditPackages;
