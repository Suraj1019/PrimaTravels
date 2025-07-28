import { useRef, useState } from "react";
import { Box, useToast } from "@chakra-ui/react";
import BreadCrumbMaker from "../../../components/BreadCrumbMaker";
import { useNavigate } from "react-router-dom";
import Form from "./Form";
import { postNewPackage } from "../../../actions/management.action";

const CreatePackages = () => {
  const [data, setData] = useState(false);
  const formRef = useRef(null);
  const toast = useToast();
  const navigator = useNavigate();

  const handleSubmit = async (payload) => {
    try {
      let res = await postNewPackage(payload);
      if (res?.success) {
        toast({
          title: "Success",
          description: "New package added",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        navigator("/management/packages");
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

  return (
    <Box p={8} minH="100vh">
      <BreadCrumbMaker
        items={[
          // { link: "/", title: "Dashboard" },
          { link: "/management", title: "Management" },
          { link: "/management/packages", title: "packages" },
          {
            link: "/management/packages/create",
            title: "Create Package",
            on: true,
          },
        ]}
      />

      {/* Main Container */}
      <Box p={4} pt={0}  boxShadow="sm">
        {/* Image Upload */}
        <Form
          data={data}
          setData={setData}
          handleSubmit={handleSubmit}
          formRef={formRef}
          isEditMode={false}
        />
      </Box>
    </Box>
  );
};

export default CreatePackages;
