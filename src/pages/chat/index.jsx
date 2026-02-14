import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ContactContainer from "./components/contact-container";
import EmptyChatContainer from "./components/empty-chat-container";
import ChatContainer from "./components/chat-container";

const Chat = () => {
  const { user } = useSelector((state) => state.user);
  const { chatType } = useSelector((state) => state.contact);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.prfSetUp) {
      toast.warning("Please setup the profile to continue.");
      navigate("/profile");
    }
  }, [user.prfSetUp, navigate]);
  return (
    <div className="flex h-screen text-white overflow-hidden">
      <ContactContainer />
      {chatType ? <ChatContainer /> : <EmptyChatContainer />}
    </div>
  );
};

export default Chat;
