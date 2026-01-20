"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import GallerySection from "./sections/gallery-section";
import ManageSection from "./sections/manage-section";
import MarketSection from "./sections/market-section";
import NoCodeSection from "./sections/nocode-section";
import FooterSection from "./sections/footer-section";
export default function Home() {
  const [showBar, setShowBar] = useState(false);
  const [active, setActive] = useState("build");

  const buildRef = useRef(null);
  const manageRef = useRef(null);
  const marketRef = useRef(null);
  const bottomRef = useRef(null);

  const baseBtn = "text-gray-700 font-medium hover:text-green-600 transition";
  const activeBtn =
    "bg-green-500 text-black px-4 py-1 rounded-full font-semibold";

  useEffect(() => {
    const buildObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShowBar(true);
         setActive("build");
      }else{
        setShowBar(false);
      }
    });
      const manageObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShowBar(true);
        setActive("manage");
      }
    });
      const marketObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShowBar(true);
        setActive("market");
      }
    });
    const bottomObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setShowBar(false);
    });

    if (buildRef.current) buildObserver.observe(buildRef.current);
     if (manageRef.current) manageObserver.observe(manageRef.current);
      if (marketRef.current) marketObserver.observe(marketRef.current);
    if (bottomRef.current) bottomObserver.observe(bottomRef.current);

    return () => {
      buildObserver.disconnect();
      manageObserver.disconnect();
      marketObserver.disconnect();
      bottomObserver.disconnect();
    };
  }, []);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const section = document.getElementById("build-section");
  //     if (!section) return;

  //     const rect = section.getBoundingClientRect();
  //     const inView = rect.top < window.innerHeight * 0.1 ;
  //     setShowBar(inView);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <header className="flex justify-between items-center px-8 py-5 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-sm bg-green-500"></div>
          <h1 className="text-xl font-semibold">eli's</h1>
        </div>

        <nav className="hidden lg:flex space-x-6 text-gray-600">
          <a href="#" className="hover:text-black">
            Books
          </a>
          <a href="#" className="hover:text-black">
            Thrive
          </a>
          <a href="#" className="hover:text-black">
            SalesIQ
          </a>
          <a href="#" className="hover:text-black">
            Inventory
          </a>
          <a href="#" className="hover:text-black">
            Billing
          </a>
          <a href="#" className="hover:text-black">
            PageSense
          </a>
          <a href="#" className="hover:text-black">
            All Products
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-green-600 hover:text-green-700">
            Talk to Sales
          </button>
          <Link
            href="/sign-in"
            className="border border-green-500 text-green-600 px-4 py-1 rounded hover:bg-green-50"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
          >
            Sign Up Free
          </Link>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            The best <span className="text-green-600">ecommerce</span> <br />
            platform for small business.
          </h1>
        </div>

        <div className="bg-white p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-6">Let's get started</h2>
          <form className="space-y-5">
            <input
              type="email"
              placeholder="Email *"
              className="w-full border p-4 rounded-full focus:outline-none focus:ring-2 focus:ring-green-200"
            />
            <input
              type="password"
              placeholder="Password *"
              className="w-full border p-4 rounded-full focus:outline-none focus:ring-2 focus:ring-green-200"
            />
            <input
              type="tel"
              placeholder="Phone Number *"
              className="w-full border p-4 rounded-full focus:outline-none focus:ring-2 focus:ring-green-200"
            />
            <p>Your data will be stored in the US data center.</p>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the{" "}
                <span className="underline">Terms of Service </span> and
                <span className="underline"> Privacy Policy</span>
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-black p-4 rounded-full font-semibold cursor-pointer"
            >
              Create your store
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="h-px w-full bg-gray-300"></div>
            </div>
            <div className="flex items-start font-bold">
              <p className="text-gray-500"> sign up using</p>
            </div>
            <div className="flex justify-center space-x-4 mt-2">
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                {" "}
                <img src="/icons8-google-logo-48.png"></img>
              </button>
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                <img src="/icons8-microsoft-365-48.png"></img>
              </button>
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                <img src="/icons8-linkedin.svg"></img>
              </button>
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                <img src="/icons8-facebook-48.png"></img>
              </button>
            </div>
            <p className="mt-4">
              Already have an account?{" "}
              <a href="#" className="text-green-600 hover:underline">
                Log in
              </a>
            </p>
          </div>
        </div>
      </section>

      {showBar && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-white shadow-lg rounded-full flex items-center space-x-6 px-6 py-2">
          <button className={active === "build" ? activeBtn : baseBtn}>
            Build
          </button>
          <button className={active === "manage" ? activeBtn : baseBtn}>
            Manage
          </button>
          <button className={active === "market" ? activeBtn : baseBtn}>
            Market
          </button>
        </div>
      )}
      <GallerySection ref={buildRef} />
      <ManageSection  />
      <MarketSection startRef={manageRef} ref={marketRef} />
      <NoCodeSection ref={bottomRef} />
      <FooterSection />
    </main>
  );
}
