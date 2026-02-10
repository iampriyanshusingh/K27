import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] text-9xl text-white pt-5 text-center">
      <div className="font-[10vw] tracking-wider uppercase leading-[8vw] flex items-center justify-center">
        L'étincelle
      </div>
      <div className="font-[10vw] tracking-wider uppercase leading-[8vw] flex items-center justify-center">
        qui
        <div className="h-[8vw] w-[16vw] rounded-full -mt-4 overflow-hidden">
          <Video />
        </div>
        génère
      </div>
      <div className="font-[10vw] tracking-wider uppercase leading-[8vw] flex items-center justify-center">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
