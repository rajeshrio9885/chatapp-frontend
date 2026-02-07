import React, { useRef, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { appThemes, getTheme } from "../../utils/utils";
import { FaPlus, FaTrash } from "react-icons/fa";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { apiClient } from "../../lib/api-client";
import { getApiEndPoint } from "../..//utils/constant.js";
import { toast } from "sonner";
import { Spinner } from "../../components/ui/spinner";
import { useNavigate } from "react-router-dom";
import { setUser } from "../../redux/slice/userSlice";

const Profile = () => {
  const { user } = useSelector((state) => state.user);
  const [isHovered, setIsHovered] = useState(false);
  const [profileData, setProfileData] = useState(user);
  const imgRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onChangePrf = (e) => {
    setProfileData((pre) => ({ ...pre, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (isDelete) => {
    try {
      const formData = new FormData();

      if (isDelete) {
        imgRef.current.value = "";
        formData.append("isDelete", isDelete);
      } else {
        if (!profileData.fNm?.trim()) {
          toast.warning("First name is mandatory");
          return;
        }
        formData.append("fNm", profileData.fNm || "");
        formData.append("lNm", profileData.lNm || "");
        formData.append("img", profileData.img);
        formData.append("color", profileData.color || 0);
      }
      setIsLoading(true);

      const response = await apiClient.put(
        getApiEndPoint("UPDATE_PROFILE"),
        formData,
      );

      if (response.status === 200) {
        setProfileData(response.data.response);
        dispatch(setUser(response.data.response));
        toast.success("Profile updated successfully");
        navigate("/chat");
      }
    } catch (error) {
      toast.error(error?.response?.data?.err || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImgChg = () => {
    const file = imgRef.current.files[0];
    const previewUrl = URL.createObjectURL(file);
    setProfileData((pre) => ({ ...pre, view: previewUrl, img: file }));
  };

  const handleDeleteImage = () => {
    setProfileData((prev) => ({
      ...prev,
      img: null,
      view: null,
    }));

    if (imgRef.current) {
      imgRef.current.value = "";
    }
  };

  return (
    <div className="bg-[#1e201f] h-screen flex items-center justify-center flex-col gap-10">
      <div className="flex flex-col gap-10 w-[80vw] md:w-max ">
        <div>
          <IoArrowBack onClick={()=>navigate(-1)} className="text-4xl lg:text-6xl text-white/90 cursor-pointer" />
        </div>
        <div className="grid grid-cols-2">
          <div
            className="h-full w-32 md:w-48 md:h-48 relative flex items-center justify-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Avatar
              className="h-32 w-32 md:w-48 md:h-48 rounded-full overflow-hidden"
              onClick={() => {
                if (!profileData.img && !imgRef.current?.files?.[0]) {
                  imgRef.current.click();
                }
              }}
            >
              <AvatarImage
                src={profileData.view || profileData?.img || null}
                className="w-full h-full object-cover bg-black"
              />
              <AvatarFallback
                className={`text-3xl md:text-5xl ${getTheme(
                  profileData?.color,
                )}`}
              >
                {(profileData.fNm && profileData.fNm[0].toUpperCase()) ||
                  (profileData.email && profileData.email[0].toUpperCase())}
              </AvatarFallback>
              {isHovered && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full ring-fuchsia-50">
                  {profileData.img ? (
                    <FaTrash
                      onClick={() => {
                        handleSubmit(true);
                        handleDeleteImage();
                      }}
                      className="text-3xl text-white cursor-pointer"
                    />
                  ) : (
                    <FaPlus className="text-3xl text-white cursor-pointer" />
                  )}
                </div>
              )}
              <input
                className="w-full h-full"
                hidden
                type="file"
                ref={imgRef}
                accept=".img,.png,.jpeg"
                onChange={handleImgChg}
              />
            </Avatar>
          </div>
          <div className="flex min-w-32 md:min-w-64 flex-col gap-5 text- items-center justify-center text-white">
            <div className="w-full cursor-not-allowed">
              <Input
                placeholder="Email address"
                value={profileData.email}
                disabled={true}
                className="p-6 rounded-lg bg-[#2c2e3b] border-none"
              />
            </div>
            <div className="w-full">
              <Input
                placeholder="First name*"
                value={profileData.fNm || ""}
                className="p-6 rounded-lg bg-[#2c2e3b] border-none"
                name="fNm"
                onChange={onChangePrf}
              />
            </div>
            <div className="w-full">
              <Input
                placeholder="Last name"
                value={profileData.lNm || ""}
                className="p-6 rounded-lg bg-[#2c2e3b] border-none"
                name="lNm"
                onChange={onChangePrf}
              />
            </div>
            <div className="flex justify-between gap-5">
              {appThemes.map((theme, index) => (
                <div
                  onClick={() =>
                    setProfileData((pre) => ({ ...pre, color: index }))
                  }
                  key={index}
                  className={`h-8 w-8 md:h-10 md:w-10 rounded-full ${theme} ${
                    profileData.color === index ||
                    (!profileData.color && index === 0)
                      ? "border-2 border-white"
                      : ""
                  } `}
                ></div>
              ))}
            </div>
            <div className="w-full">
              <Button
                onClick={() => handleSubmit()}
                className="h-16 w-full bg-purple-700 hover:bg-purple-900 transition-all duration-300"
              >
                {isLoading ? <Spinner /> : "Save changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
