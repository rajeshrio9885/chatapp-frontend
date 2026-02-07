import React from "react";
import ChatHeader from "./components/ChatHeader";
import MessageBar from "./components/MessageBar";
import MessageContainer from "./components/MessageContainer";

const ChatContainer = () => {
  return <div className="fixed top-0 h-screen w-screen bg-[#1c1d25] flex flex-col md:static md:flex">
    <ChatHeader/>
    <MessageContainer/>
    <MessageBar/>
  </div>;
};

export default ChatContainer;
