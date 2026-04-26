import React from 'react'
import digitLogo from '../assets/digit-logo.png'
import digitBg from '../assets/digit-bg.png'

const Digit = () => {
  return (
    <section
      className="bg-center bg-cover py-20 overflow-hidden"
      style={{ backgroundImage: `url(${digitBg})` }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-1/2 w-full text-white">
            <img
              src={digitLogo}
              loading="lazy"
              alt="DIGIT Logo"
              className="max-w-[220px] mb-8"
            />

            <h2 className="text-[1.6rem] lg:text-[2.2rem] font-light leading-tight mb-6">
              Our open source <br />
              <span className="text-[2rem] lg:text-[2.8rem] font-bold inline-block">
                technology-for-good <br />
                platform
              </span>
            </h2>

            <p className="text-[1rem] lg:text-base leading-8 max-w-[600px] mb-8">
              DIGIT, short for Digital Infrastructure for Governance,
              Inclusion and Transformation is eGov's open-source
              platform with reusable building blocks and shared data
              registries that can be used to build solutions in
              multiple sectors.
            </p>

            <button className="inline-block px-6 py-3 bg-white text-[#0b1f5c] rounded-full font-medium transition duration-300 hover:bg-gray-100">
              Explore the platform
            </button>
          </div>
          <div className="lg:w-1/2 w-full text-center">
            <img
              src="https://placehold.co/580x500"
              loading="lazy"
              alt="digit img"
              className="w-full max-w-full h-auto mx-auto"
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default Digit