import React, { useContext, useEffect, useRef, useState } from "react";
import { GrAttachment } from "react-icons/gr";
import { RiEmojiStickerLine } from "react-icons/ri";
import { IoSend } from "react-icons/io5";
import EmojiPicker from "emoji-picker-react";
import { useSelector } from "react-redux";
import { socketContext } from "@/context/socketContext";

const MessageBar = () => {
  const [message, setMessage] = useState("");
  const [isShowEmoji, setIsShowEmoji] = useState(false);
  const emojiRef = useRef();
  const { user } = useSelector((state) => state.user);
  const { slctChatMgs, chatType } = useSelector((state) => state.contact);
  const Socket = useContext(socketContext);

  const handleSendMessage = async () => {
    if (chatType === "chat") {
      console.log("messa",message)
      Socket.current.emit("sendMessage", {
        sender: user._id,
        content: message,
        recipient: slctChatMgs._id,
        messageType: "text",
        fileUrl: undefined,
      });
    }
  };

  useEffect(() => {
    function closeEmoji(event) {
      if (emojiRef.current && !emojiRef.current.contains(event.target)) {
        setIsShowEmoji(false);
      }
    }
    document.addEventListener("mousedown", closeEmoji);

    return () => {
      document.removeEventListener("mousedown", closeEmoji);
    };
  }, [emojiRef]);

  return (
    <div className="h-[10vh] bg-[#1c1d25] flex justify-center items-center px-8 mb-6 gap-6">
      <div className="flex-1 flex bg-[#2a2b33] rounded-md items-center gap-5 pr-5">
        <input
          type="text"
          className="flex-1 p-5 bg-transparent rounded-md focus:border-none focus:outline-none"
          placeholder="Enter Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="text-neutral-500 focus:border-none focus:outline-none focus:text-white duration-300 transition-all">
          <GrAttachment className="text-2xl" />
        </button>
        <div className="relative">
          <button
            className="text-neutral-500 focus:border-none focus:outline-none focus:text-white duration-300 transition-all"
            onClick={() => setIsShowEmoji(true)}
          >
            <RiEmojiStickerLine className="text-2xl" />
          </button>
          <div className="absolute bottom-16 right-0" ref={emojiRef}>
            <EmojiPicker
              open={isShowEmoji}
              theme="dark"
              onEmojiClick={(emojiObject) =>
                setMessage((pre) => pre + emojiObject.emoji)
              }
            />
          </div>
        </div>
      </div>
      <button
        className="bg-[#8417ff] rounded-md flex item-center justify-center p-5 hover:bg-[#741bda] focus:bg-[#741bda] focus:border-none focus:outline-none focus:text-white duration-300 transition-all"
        onClick={handleSendMessage}
      >
        <IoSend className="text-2xl" />
      </button>
    </div>
  );
};

export default MessageBar;
