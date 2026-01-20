import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
export default function NoCodeSection({ref}) {
  return (
    <section className="w-full bg-[#f8f8f8] py-20 flex flex-col items-center text-center">
      
      <div className="relative mb-10 ">
        <img 
          src="/icons8-paint-brush-50.png"
          className="absolute -left-16 mt-0 w-14 h-13"
        />

        <div className="bg-[#1ec8a6] h-6 w-[380px] rounded-full"></div>

        <h2 className="absolute inset-0 flex items-center justify-center text-4xl font-semibold font-[cursive] text-black">
          No code Mode
        </h2>
      </div>

      <p className="max-w-2xl text-gray-700 mb-12 leading-relaxed text-[17px]">
        <strong>AI-based website builder.</strong> Your perfect online store should be easy 
        to create and maintain. Generate it in no time using dedicated business 
        themes, and design stylish product pages by drag-and-dropping building blocks.
      </p>

       <div className="h-[500px] rounded-lg  bg-transparent cursor-pointer ">
          <DotLottieReact src= "/Ecommerce online shop blue.lottie" loop autoplay />
          </div>

      <div ref={ref} className="text-4xl font-bold mb-3">+</div>

      <p className="text-gray-600 text-lg">
        3 million+ free photos
      </p>
    </section>
  );
}