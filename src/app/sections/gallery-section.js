"use client";
import { useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function GallerySection({ref}) {
  const [gallery, setGallery] = useState(
    <div className="bg-white mt-12 rounded-lg p-8 shadow-lg text-gray-800">
      <h3 className="text-left text-lg font-semibold mb-4 text-gray-700">
        Templates Gallery
      </h3>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-40 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 font-medium"
          >
            Template {i + 1}
          </div>
        ))}
      </div>
    </div>
  );

  function showGallery(condition) {
    switch (condition) {
      case 1:
        setGallery(
          <div className="h-110 rounded-2xl w-full">
            {" "}
            <DotLottieReact src="/Website design.lottie" loop autoplay />
          </div>
        );
        break;
      case 2:
        setGallery(
        <div className="h-110 rounded-lg bg-black w-full ">
          {""}
          <DotLottieReact src= "/Web Development (1).lottie" loop autoplay/>
        </div>
        );
        break;
      case 3:
        setGallery(
        <div className="h-110 rounded-lg bg-blue-500 w-full">
          {""}
          <DotLottieReact src= "/Welcome.lottie" loop autoplay/> 
        </div>
        );
        break;

      default:
        setGallery(
          <div className="bg-white mt-12 rounded-lg p-8 shadow-lg text-gray-800">
            <h3 className="text-left text-lg font-semibold mb-4 text-gray-700">
              Templates Gallery
            </h3>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-40 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 font-medium"
                >
                  Template {i + 1}
                </div>
              ))}
            </div>
          </div>
        );
        break;
    }
  }
  return (
    <section  id="build-section" className="bg-green-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-green-300 font-semibold mb-2">Build</p>
        <h2 className="text-5xl font-bold leading-tight mb-4">
          Build an online store that <br />
          <span className="text-white">never sleeps.</span>
        </h2>

        <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-600">
          Build an online store today
        </button>
        <div className="m-8">{gallery}</div>
        <div ref={ref} className="mt-16 grid md:grid-cols-4 gap-8 text-left">
          <div className="cursor-pointer" onClick={() => showGallery()}>
            <h4 className="text-green-300 font-semibold mb-2">
              Show your brand in bold
            </h4>
            <p className="text-gray-300 text-sm cursor-pointer hover:text-white">
              Pick from an array of customizable ecommerce store themes for your
              online store and attract your kind of customers.
            </p>
          </div>
          <div className="cursor-pointer" onClick={() => showGallery(1)}>
            <h4 className="text-green-300 font-semibold mb-2">
              Launch with zero code
            </h4>
            <p className="text-gray-300 text-sm cursor-pointer hover:text-white">
              Save time and costs on coding and confidently run your store on
              zero code. Pick a domain, list your products, and start selling -
              it is as easy as it sounds.
            </p>
          </div>
          <div className="cursor-pointer" onClick={() => showGallery(2)}>
            <h4 className="text-green-300 font-semibold mb-2">
              Customize, start to finish
            </h4>
            <p className="text-gray-300 text-sm cursor-pointer hover:text-white">
              Show your buyers how easy and secure it is to shop from you, from
              adding products to their carts till having a clean, customizable
              checkout process.
            </p>
          </div>
          <div className="cursor-pointer" onClick={() => showGallery(3)}>
            <h4 className="text-green-300 font-semibold mb-2">
              Curate pretty displays
            </h4>
            <p className="text-gray-300 text-sm cursor-pointer hover:text-white">
              Thoughtfully list, categorize, and add your products to a
              collection, making sure you display your products within a click's
              reach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
