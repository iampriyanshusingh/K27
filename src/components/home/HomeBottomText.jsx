import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex justify-center items-center gap-2 text-white mb-3">
      <Link className="text-[6vw] leading-[6vw] uppercase border-3 border-white rounded-full px-10 pt-2">
        Projets
      </Link>
      <Link className="text-[6vw] leading-[6vw] uppercase border-3 border-white rounded-full px-10 pt-2">
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;
