import { animationDefaultOption } from "../../../../utils/utils";
import React from "react";
import Lottie from "react-lottie";

const EmptyChatContainer = () => {
  return (
    <div className="flex-1 md:bg-[#1c1d25] md:flex flex-col justify-center items-center hidden duration-1000 transition-all">
      <Lottie
        isClickToPauseDisabled={true}
        width={200}
        height={200}
        options={animationDefaultOption}
      />
      <h1 className="text-xl md:text-2xl">
        Hi<span className="text-purple-500">! </span>Welcome to{" "}
        <span className="text-purple-500">Super</span> Chat App.
      </h1>
    </div>
  );
};

export default EmptyChatContainer;
