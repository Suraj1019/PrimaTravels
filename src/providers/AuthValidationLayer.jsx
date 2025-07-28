import { Signin } from "../pages/auth/Signin";
import { Loading } from "../components/Loading";
import { createContext, useLayoutEffect, useState } from "react";
import PropTypes from "prop-types";
const SERVER = import.meta.env.VITE_API_URL;
export const AuthContext = createContext();

const AuthValidationLayer = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setLoading] = useState(true);

  useLayoutEffect(() => {
    const validateAuthSession = async () => {
      try {
        const token = localStorage.getItem("prima_session");
        setToken(token);
        const response = await fetch(`${SERVER}/validate/token`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();
        if (response.ok) {
          setUser(data.data);
        } else {
          console.error("Authentication failed:", data.message);
        }
      } catch (error) {
        console.error("Error during token validation:", error);
      }

      setLoading(false);
    };

    // Validate authentication session on load
    validateAuthSession();
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  if (!user) {
    return <Signin />;
  }

  return (
    <AuthContext.Provider value={{ user, token }}>
      {children}
    </AuthContext.Provider>
  );
};
AuthValidationLayer.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthValidationLayer;
