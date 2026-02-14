import { HOST } from "@/utils/constant";
import { createContext, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";

export const socketContext = createContext();

export const SocketProvider = ({ children }) => {
  const socket = useRef();
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    if (user) {
      socket.current = io(HOST, {
        withCredentials: true,
        query: { userId: user._id },
      });
      socket.current.on("connect", () => {
        console.log("connected to server");
      });
      return () => {
        socket.current.disconnect();
      };
    }
  }, [user]);

  return (
    <socketContext.Provider value={socket.current}>
      {children}
    </socketContext.Provider>
  );
};
