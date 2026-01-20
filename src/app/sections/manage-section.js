import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const ManageSection = ({ref}) => {
  return (
    <section
      id="manage"
      className="bg-[#f9f7f4] text-center min-h-screen flex flex-col justify-center items-center px-6 md:px-12"
    >
     
      <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px]  flex  justify-center text-gray-600">
        <h3 className="text-2xl font-semibold absolute text-center">
          From shopping carts to content customers
          <br />
          <span className="text-black font-bold">
            your entire order cycle, automated
          </span>
          <div ref={ref} className="h-[600px] rounded-lg w-full bg-transparent cursor-pointer ">
          <DotLottieReact src= "/Website CMS.lottie" loop autoplay />
          </div>
        </h3>

        
      </div>
    </section>
  );
};

export default ManageSection;