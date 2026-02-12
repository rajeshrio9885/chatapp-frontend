import { useNavigate } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../../components/ui/avatar";
import { getTheme } from "../../../../../utils/utils";
import React from "react";
import { useSelector } from "react-redux";

const ProfileInfo = ({ isNavigate, contact }) => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const navigatePrf = () => {
    if (isNavigate) {
      navigate("/profile");
    }
  };

  return (
    <div className="m-3 cursor-pointer">
      <div className="flex items-center  gap-2" onClick={navigatePrf}>
        <Avatar className="h-12 w-12 md:w-12 rounded-full overflow-hidden">
          <AvatarImage
            src={contact?.img || user?.img || null}
            className="w-full h-full object-cover bg-black"
          />
          <AvatarFallback className={`text-lg ${getTheme(user?.color)}`}>
            {(contact?.fNm && contact.fNm[0].toUpperCase()) ||
              (user.fNm && user.fNm[0].toUpperCase()) ||
              (contact?.email && contact.email[0].toUpperCase()) ||
              (user.email && user.email[0].toUpperCase())}
          </AvatarFallback>
        </Avatar>
        <div className="">
          <div>{contact?.fNm || user?.fNm || ""}</div>
          {contact?.email ? <div>{contact?.email}</div> : ""}
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
