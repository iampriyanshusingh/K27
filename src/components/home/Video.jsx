import React from "react";
import { Video_URL } from "../../utils/Constant";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src={Video_URL}
      ></video>
    </div>
  );
};

export default Video;
