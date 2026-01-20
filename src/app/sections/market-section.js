import React from "react";
const MarketSection = ({ref, startRef}) => {
  return (
    <section
      id="market"
      ref={startRef}
      className="bg-white w-full px-6 md:px-20 py-24"
    >
        <div className="max-w-6xl mx-auto px-6 lg:px-4">
      
      <p className="text-red-500 font-semibold text-lg mb-2">Market</p>

      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-10">
        Tools to find your <span className="line-through text-green-600">buyers</span>{" "}
        loyal fan-base.
      </h2>

      <div className="flex justify-end mb-12">
        <button className="px-5 py-2 bg-white border rounded-full shadow-md hover:shadow-lg transition">
          Start selling in style
        </button>
      </div>


      <div className="grid md:grid-cols-2 gap-6 ">

        <div className="bg-[#fcf6e8] p-6 rounded-xl border">
          <p className="text-sm font-semibold text-red-500 mb-3">SEO</p>
          <h3 className="text-xl font-bold mb-2">Be the first store in search</h3>
          <p className="text-gray-700 text-sm">
            The built-in and extensible SEO tools ensure your store is found first
            when a shopper is looking to make a purchase.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <p className="text-sm font-semibold text-pink-500 mb-3">SOCIAL SELLING</p>
          <h3 className="text-xl font-bold mb-2">Make them buy where they browse</h3>
          <p className="text-gray-700 text-sm">
            Make it easier for your buyers to shop from you, regardless of what social
            platform they're on.
          </p>
        </div>

        <div className="bg-green-700 text-white p-6 rounded-xl">
          <p className="text-sm font-semibold mb-3">CAMPAIGNS</p>
          <h3 className="text-xl font-bold mb-2">Get shoppers to the finish line</h3>
          <p className="text-sm text-green-100">
            Turn all your shoppers into buyers as you prompt them to finish their
            checkout line using effective campaigns and notifications.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden border">
          <img
            src="/photo.avif"
            className="w-full h-full object-cover"
          />
        </div>

        <div ref={ref} className="bg-white p-6 rounded-xl border">
          <p className="text-sm font-semibold text-orange-500 mb-3">
            CONTENT MANAGEMENT
          </p>
          <h3 className="text-xl font-bold mb-2">Nurture them with content</h3>
          <p className="text-gray-700 text-sm">
            Keep your audience up to date with all kinds of content, helping them
            become more aware of your business.
          </p>
        </div>

        <div className="bg-[#fcf6e8] p-6 rounded-xl border">
          <p className="text-sm font-semibold text-yellow-600 mb-3">
            ZOHO'S AI BOT
          </p>
          <h3 className="text-xl font-bold mb-2">Let your products find their buyers</h3>
          <p className="text-gray-700 text-sm">
            Put Zoho's AI bot to use to show products your shoppers might like based
            on their past shopping behavior.
          </p>
        </div>
        </div>
      </div>
    </section>
  );
};

export default MarketSection;
