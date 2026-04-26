import React from 'react'
import heroBg from '../assets/hero-bg.png'
import headingBg from '../assets/heading-bg.png'
const Hero = () => {
  return (
    <section className="hero">
        <div
            className="h-[90vh] bg-contain bg-right bg-no-repeat flex justify-center hidden lg:flex"
            style={{ backgroundImage: `url(${heroBg}) ` }}
        >
            <div className='grid grid-cols-2 max-w-6xl text-[#0b1f5c]'>
                <div className="flex flex-col items-start justify-center font-[350]">
                    <h1 className='text-[3rem] leading-[1.2]'>
                        20 years of digital transformation in <br/>
                        public service delivery <br/>
                        <span
                            className="text-[3.8rem]  font-semibold inline-block bg-contain bg-center bg-no-repeat px-4"
                            style={{
                                backgroundImage: `url(${headingBg})`,
                                backgroundSize: "100% 100%"
                            }}
                            >
                            It's possible.
                        </span>
                        
                    </h1>
                    <p className='mt-8'>Catalysts. Ecosystem enablers. Problem Solvers.<br/>
                        At eGov, we’re driven by the power of open digital<br/>
                        infrastructure and ecosystems to enable governments<br/>
                        deliver accessible, inclusive and transparent services to<br/>
                        every citizen.
                    </p>
                    <div className="flex gap-4 mt-10">
                        <button className='bg-[#39c6e6] py-[0.4rem] px-[0.7rem] rounded-full text-white'>Our Approach</button>
                        <button className='rounded-full border border-[#0b1f5c] py-[0.4rem] px-[0.7rem]'>Our Impact</button>
                    </div>
                </div>
                <div>

                </div>
            </div>
            
        </div>
        <div className="max-lg:flex hidden flex-col">
            <div>
                <img src={heroBg} alt="" />
            </div>
            <div className="flex flex-col items-center justify-center text-[#0b1f5c] text-center">
                    <h1 className='text-[2rem] leading-[1.2]'>
                        20 years of digital transformation in <br/>
                        public service delivery <br/>
                        <span
                            className="text-[2rem] font-semibold inline-block bg-contain bg-center bg-no-repeat px-4"
                            style={{
                                backgroundImage: `url(${headingBg})`,
                                backgroundSize: "100% 100%"
                            }}
                            >
                            It's possible.
                        </span>
                        
                    </h1>
                    <p className='mt-8 px-4'>Catalysts. Ecosystem enablers. Problem Solvers.
                        At eGov, we’re driven by the power of open digital
                        infrastructure and ecosystems to enable governments
                        deliver accessible, inclusive and transparent services to
                        every citizen.
                    </p>
                    <div className="flex gap-4 mt-10">
                        <button className='bg-[#39c6e6] py-[0.4rem] px-[0.7rem] rounded-full text-white'>Our Approach</button>
                        <button className='rounded-full border hover:text-white hover:bg-[#39c6e6] border-[#0b1f5c] py-[0.4rem] px-[0.7rem]'>Our Impact</button>
                    </div>
                </div>
        </div>
    </section>
  )
}

export default Hero