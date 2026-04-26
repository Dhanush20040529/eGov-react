import React from 'react'
import headingBg from '../assets/heading-bg.png'

const Sustainable = () => {
  return (
   <section className="bg-[#f7f7f7] py-">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <h2 className="text-[1.8rem] lg:text-[2.4rem] font-light text-[#0b1f5c] leading-tight">
            20 years of reimagining for citizens and
            <br />
            <span
              className="lg:text-[3rem] text-[2rem] font-bold inline-block px-6 py-1 bg-center bg-no-repeat bg-contain"
              style={{ backgroundImage: `url(${headingBg})` }}
            >
              sustaining change
            </span>
          </h2>

          <p className="max-w-[900px] mx-auto mt-6 text-base leading-8 text-[#1b2c6b] px-4 md:px-12">
            Technology is powerful, but is only one piece of the puzzle, when it comes to enhancing the quality of life for every citizen. To have sustainable impact at scale, the collective energy of local networks to solve local problems needs to be tapped into. Our partners & networks bring this collective energy to life. The ecosystem already exists; our task is to facilitate and amplify their efforts. For 20 years, we’ve been turning small steps into lasting, meaningful change, so that no citizen is left behind.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-10">
          <div className="w-full sm:w-[45%] lg:w-[30%]">
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://placehold.co/350x250"
                 loading="lazy"
                alt="card 1"
                className="w-full block rounded-2xl"
              />
            </div>
          </div>

          <div className="w-full sm:w-[45%] lg:w-[30%]">
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://placehold.co/350x250"
                 loading="lazy"
                alt="card 2"
                className="w-full block rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            className="mb-8 inline-block px-9 py-3 border border-[#0b1f5c] rounded-full text-[#0b1f5c] font-medium transition duration-300 hover:bg-[#0b1f5c] hover:text-white"
          >
            About Us
          </button>
        </div>

      </div>
    </section>
  )
}

export default Sustainable