import { createContext, useContext, useEffect, useState } from "react";
import { getLoggedinUser } from "../service/services";
import { useQuery } from "@tanstack/react-query";

const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState({});

  const { isPending, error, data } = useQuery({
    queryKey: ["user"],
    queryFn: getLoggedinUser,
  });

  useEffect(() => {
    if (data) {
      // eslint-disable-next-line
      setUser(data);
    }
  }, [data]);

  function login(user) {
    setUser(user);
  }

  function signup(user) {
    setUser(user);
  }

  function logout() {
    setUser({});
  }

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        login,
        signup,
        logout,
        isPending,
        error,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  const context = useContext(UserContext);

  if (context === undefined)
    throw new Error("User context was used outside its provider!");

  return context;
}

// eslint-disable-next-line
export { UserProvider, useUser };
