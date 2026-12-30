import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { jwtDecode } from "jwt-decode";

interface UserContextType {
  userToken: string | null;
  setUserToken: Dispatch<SetStateAction<string | null>>;
  myId: string | null;
}

export const UserContext = createContext<UserContextType>({
  userToken: null,
  setUserToken: () => {},
  myId: null,
});

export default function UserContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [myId, setMyId] = useState<string | null>(null);
  const [userToken, setUserToken] = useState<string | null>(
    localStorage.getItem("userToken"),
  );

  useEffect(() => {
    if (userToken) {
      const { user }: { user: string } = jwtDecode(userToken);
      setMyId(user);
    }
  }, [userToken]);

  return (
    <UserContext.Provider value={{ userToken, setUserToken, myId }}>
      {children}
    </UserContext.Provider>
  );
}
