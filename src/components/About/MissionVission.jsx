import React from "react";
import { FiTarget, FiCompass, FiCheckCircle } from "react-icons/fi";

const missionItems = [
  {
    title: "Holiness Lifestyle",
    text: "To make holiness the lifestyle of every member as we pursue the vision of making heaven."
  },
  {
    title: "Church Planting",
    text: "To establish churches within five minutes walking distance in developing countries and five minutes driving distance in developed countries."
  },
  {
    title: "The Great Commission",
    text: "To continue reaching every nation of the world with the Gospel of Jesus Christ until His commission is fulfilled."
  }
];

const vissionItems = [
    {
    title: "Make Heaven",
    text: "To make holiness the lifestyle of every member as we pursue the vision of making heaven."
  },
  {
    title: "Take As Many People As Possible To Heaven",
    text: "To establish churches within five minutes walking distance in developing countries and five minutes driving distance in developed countries."
  },
  {
    title: "Reach Every Family",
    text: "To continue reaching every nation of the world with the Gospel of Jesus Christ until His commission is fulfilled."
  }    
      
]

const MissionVision = () => {
  return (
    <section className="bg-gradient-to-b from-[#F8F9FB] via-white to-[#F4F6F8] py-28">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-inter text-sm font-semibold uppercase tracking-[0.45em] text-[#D4AF37]">
            Our Mission & Vision
          </span>

          <h2 className="mt-5 font-didot text-4xl text-[#071628] md:text-5xl">
            Living Out God's Purpose
          </h2>

          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D77B]" />

          <p className="mt-8 text-lg leading-8 text-gray-600">
            At RCCG Divine Assembly, we are committed to fulfilling the global
            vision of The Redeemed Christian Church of God by leading people
            into a life-changing relationship with Jesus Christ.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-10 lg:grid-cols-2">

          {/* Vision */}

          <div className="group rounded-[32px] border border-gray-200 bg-white p-10 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-white shadow-lg">

              <FiCompass size={30}/>

            </div>

            <h3 className="mt-8 font-didot text-3xl text-[#071628]">
              Vision Statement
            </h3>

            <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent" />

            <div className="mt-8 space-y-8">

                {vissionItems.map((item, index) =>(
                  <div
                  key={index}
                  className="flex gap-4 rounded-2xl  bg-[#F8F9FB] p-5 transition duration-300 hover:bg-[#FFF9E8]"
                  >
                     <div className="mt-1">

                        <FiCheckCircle 
                        className="text-[#D4AF37]" size={22}/>
                        
                    </div>   

                    <div>

                        <h4 className="font-semibold text-[#071628]">
                           {item.title}   
                        </h4>

                        <p className="mt-2 leading-7 text-gray-600">
                          {item.text}    
                        </p>
                    </div>

                  </div>
                ))}  


            </div>

          </div>

          {/* Mission */}

          <div className="group rounded-[32px] border border-gray-200 bg-white p-10 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-white shadow-lg">

              <FiCompass size={30} />

            </div>

            <h3 className="mt-8 font-didot text-3xl text-[#071628]">
              Our Mission
            </h3>

            <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent" />

            <div className="mt-8 space-y-6">

              {missionItems.map((item, index) => (

                <div
                  key={index}
                  className="flex gap-4 rounded-2xl bg-[#F8F9FB] p-5 transition duration-300 hover:bg-[#FFF9E8]"
                >

                  <div className="mt-1">

                    <FiCheckCircle
                      className="text-[#D4AF37]"
                      size={22}
                    />

                  </div>

                  <div>

                    <h4 className="font-semibold text-[#071628]">
                      {item.title}
                    </h4>

                    <p className="mt-2 leading-7 text-gray-600">
                      {item.text}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default MissionVision;