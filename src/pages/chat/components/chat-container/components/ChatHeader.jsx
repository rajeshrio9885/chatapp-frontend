import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { setCloseChat } from "@/redux/slice/contactSlice";
import { getTheme } from "@/utils/utils";
import React from "react";
import { RiCloseFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";

const ChatHeader = () => {
  const { contact } = useSelector((state) => state.contact);

  const dispatch = useDispatch();
  const handleCloseChat = () => {
    dispatch(setCloseChat());
  };

  return (
    <div className="h-[10vh] border-b-2 border-[#2f303b] flex item-center justify-between ">
      <div className="flex gap-5 items-center w-full justify-between p-7">
        <div className="flex gap-3 items-center justify-center">
          <Avatar className="h-12 w-12 md:w-12 rounded-full overflow-hidden">
            <AvatarImage
              src={contact?.img}
              className="w-full h-full object-cover bg-black"
            />
            <AvatarFallback className={`text-lg ${getTheme(contact)}`}>
              {(contact?.fNm && contact.fNm[0].toUpperCase()) ||
                (contact?.email && contact.email[0].toUpperCase())}
            </AvatarFallback>
          </Avatar>
          <div>
            <div>{contact?.fNm || ""}</div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-5">
          <button
            onClick={handleCloseChat}
            className="text-neutral-500 focus:border-none focus:outline-none focus:text-white duration-300 transition-all"
          >
            <RiCloseFill className="text-3xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
