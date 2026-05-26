import { useEffect, useState } from "react";
import api from "../services/api";
import { logError } from "../utils/logError";

function useCheckAuth() {
  const token = localStorage.getItem("token");

  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get("/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setAvatar(data.avatar);
        setIsAuthenticated(true);
      } catch (error) {
        console.log(error);
        
      logError(error, {
        section: "auth/profile"
      });
        setIsAuthenticated(false);
      }
    };

    if (token) {
      checkAuth();
    } else {
      setIsAuthenticated(false);
    }
  }, [token]);

  return {
    isAuthenticated,
    avatar,
  };
}

export default useCheckAuth;