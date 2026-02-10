import Title from "../../../../components/Title";
import React from "react";
import { BsChatQuoteFill } from "react-icons/bs";
import ProfileInfo from "./components/ProfileInfo";
import { IoIosLogOut } from "react-icons/io";
import { toast } from "sonner";
import { getApiEndPoint } from "../../../../utils/constant";
import { apiClient } from "../../../../lib/api-client";
import { useDispatch } from "react-redux";
import { setUser } from "../../../../redux/slice/userSlice";
import NewDM from "./components/NewDM";

const ContactContainer = () => {
  const dispatch = useDispatch();
  const handleLogout = async () => {
    try {
      const res = await apiClient.post(
        getApiEndPoint("LOG_OUT"),
        {},
        { withCredentials: true },
      );

      if (res.status === 200) {
        dispatch(setUser({}));
      }
    } catch (error) {
      if (error) toast.error("Unknown error");
    }
  };
  return (
    <div className="relative md:w-[35vw] lg:w-[30vw] xl:w-[20vw] bg-[#1b1c24] border-r-2 border-[#2f303b] w-full">
      <div className="pt-3 text-2xl flex align-center li leading-none gap-1 md:ml-1">
        <BsChatQuoteFill />
        <span className="text-purple-500">Super Chatapp</span>
      </div>
      <div className="my-5">
        <div className="flex items-center justify-between pr-10">
          <Title text="Direct Messages" />
          <NewDM />
        </div>
      </div>
      <div className="my-5">
        <div className="flex items-center justify-between pr-10">
          <Title text="Channels" />
        </div>
      </div>
      <div className="absolute bottom-0 bg-[#1b1c24] border border-r-2 border-[#2f303b] w-full px-2">
        <div className="flex items-center justify-between">
          <ProfileInfo isNavigate={true} />
          <IoIosLogOut
            className="text-2xl mr-2 cursor-pointer"
            onClick={handleLogout}
          />
        </div>
      </div>
    </div>
  );
};

export default ContactContainer;
