import { createContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { getOrganizationData } from "../actions/organizationProfile.action";

export const OrganizationContextProvider = createContext();
const ContextProvider = ({ children }) => {
  const [organizationData, setOrganizationData] = useState("");

  useEffect(() => {
    const fetchOrganizationData = async () => {
      try {
        let data = await getOrganizationData();
        setOrganizationData(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrganizationData();
  }, []);

  return (
    <OrganizationContextProvider.Provider
      value={{ organizationData, setOrganizationData }}
    >
      {children}
    </OrganizationContextProvider.Provider>
  );
};
ContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ContextProvider;
