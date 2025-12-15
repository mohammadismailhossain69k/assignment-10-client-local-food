import React from "react";
import {  ScaleLoader } from "react-spinners";


const Loading = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <ScaleLoader

        color="#7e22ce"  
        size={60}         
        speedMultiplier={1.5} 
      />
    </div>
  );
};

export default Loading;
