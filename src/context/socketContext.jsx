import { addMessage } from "@/redux/slice/contactSlice";
import { HOST } from "@/utils/constant";
import { isEmptyObject } from "@/utils/helper";
import { createContext, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";

export const socketContext = createContext();

export const SocketProvider = ({ children }) => {
  const socket = useRef();
  const { user } = useSelector((state) => state.user);
  const { slctChatMgs, chatType } = useSelector((state) => state.contact);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!isEmptyObject(user)) {
      socket.current = io(HOST, {
        withCredentials: true,
        query: { userId: user._id },
      });
      socket.current.on("connect", () => {
        console.log("connected to server");
      });

      const handleReceiveMgs = (message) => {
        if (
          chatType !== undefined &&
          slctChatMgs &&
          (slctChatMgs._id === message.sender?._id ||
            slctChatMgs._id === message.recipient?._id)
        ) {
          console.log("rec", message);
          dispatch(addMessage(message));
        }
      };

      socket.current.on("recieveMessage", handleReceiveMgs);

      return () => {
        socket.current.disconnect();
      };
    }
  }, [user,slctChatMgs,chatType]);

  return (
    <socketContext.Provider value={socket}>{children}</socketContext.Provider>
  );
};
