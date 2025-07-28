import { useEffect, useState } from "react";
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Image,
  Switch,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { fetchAllAds, toggleAdActiveStatus } from "../../actions/ads.action";
import { Loading } from "../../components/Loading";

const OfferList = () => {
  const toast = useToast();
  const [ads, setAds] = useState();
  const [loading, setLoading] = useState(false);

  const getAds = async () => {
    try {
      setLoading(true);
      let adsList = await fetchAllAds();
      setAds(adsList);
    } catch (error) {
      console.error("Error fetching ads:", error);
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggleChange = async (id) => {
    try {
      await toggleAdActiveStatus(id);
      toast({
        title: "Success",
        description: "Status updated successfully",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      getAds();
    } catch (error) {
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
    getAds();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <Table variant="simple">
      <Thead>
        <Tr>
          <Th>Title</Th>
          <Th>Preview</Th>
          <Th>Active</Th>
        </Tr>
      </Thead>
      <Tbody>
        {ads?.map((offer) => (
          <Tr key={offer?._id}>
            <Td>{offer?._id}</Td>
            <Td>
              <Image src={offer?.url} alt={offer?._id} boxSize="50px" />
            </Td>
            <Td>
              <VStack align="stretch">
                <Switch
                  defaultChecked={offer?.isActive}
                  size="sm"
                  onChange={() => handleToggleChange(offer._id)}
                />
              </VStack>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  );
};

export default OfferList;
