import React from 'react'
import statisticsBg from '../assets/statistics-bg.webp'

const Statistics = () => {
  return (
    <section className='statistics mt-10 lg:mt-0'>
        <div
            className="h-[100vh] bg-cover bg-center bg-no-repeat flex justify-center"
            style={{ backgroundImage: `url(${statisticsBg})` }}
        >
            <div className="h-full w-[100vw] bg-[rgba(0,0,0,0.6)] flex justify-center">
                <div className="max-w-6xl w-6xl flex flex-col text-white justify-around lg:justify-between py-15">
                    <div className="flex flex-col lg:flex-row justify-between items-center">
                        <h1 className='text-[3rem] lg:text-[5rem]'>1,000,000,100+</h1>
                        <p>Citizens availing public services through eGov's<br/> Digital Public Goods (DPG)</p>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-[3rem] lg:gap-0 justify-between mb-12">
                        <div className='flex flex-col items-center'>
                            <h1 className='text-[3rem]'>1.1 Billion+</h1>
                            <p>Public services delivered</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h1 className='text-[3rem]'>50+ partners</h1>
                            <p>From technology, governments and NGOs</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
  )
}

export default Statistics