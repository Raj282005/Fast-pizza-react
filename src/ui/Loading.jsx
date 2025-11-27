import React from "react";

export const Loading = () => {
  return <div className="absolute inset-0 bg-slate-200/20 flex justify-center items-center backdrop-blur-sm">
    <div className="loader"></div>
  </div>;
};
