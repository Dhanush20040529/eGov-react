import React from 'react'

const Problem = () => {
    const btns = [
        {
            name:"Public Health",
            active:true
        },
        {
            name:"Public Finance",
            active:false
        },
        {
            name:"Local Governance",
            active:false
        },
        {
            name:"Water & Sanitation",
            active:false
        }

    ]


    const cards = [
        {
            title:"210+",
            p:"cities LIVE with 10BedICU across India",
            
        },
         {
            title:"2 Bn",
            p:"COVID-19 vaccination certificates issued",
            
        }
    ]

  return (
    <section className="bg-[#f5f5f5]">
      <div className="lg:max-w-6xl max-w-2xl mx-auto px-4 flex justify-center">   
        <div className="relative -top-20 z-50 bg-white rounded-[20px] p-4 lg:p-8 py-12 shadow-lg w-full">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-5/12 w-full">
                <h2 className="text-[1.5rem] max-lg:text-center lg:text[2.2rem] text-[#0b1f5c] font-light leading-tight">
                    Big problems need <br />
                    <span className="lg:text-[3rem] text-[2rem] font-bold">
                        bold approaches
                    </span>
                </h2>
              <div className="flex flex-col gap-3 mt-8">
                {
                    btns.map(btn=>(
                        <button className={`max-lg:self-center w-[75%] py-2 px-4 transition duration-300 rounded-full ${btn.active? "bg-[#0b1f5c] text-white": "hover:text-white hover:bg-[#0b1f5c] border border-[#0b1f5c] text-[#0b1f5c] bg-white" }   font-medium`}>
                            {btn.name}
                        </button>
                    ))
                }
              </div>
            </div>
            <div className="lg:w-7/12 w-full">
              <div className="flex flex-row justify-around gap-2 sm:gap-10 max-sm:px-0 max-lg:px-10">
                {cards.map(card => (
                    <div className="md:w-1/2 lg:h-[450px] rounded-2xl bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: "url(https://placehold.co/200x200/png)" }}
                    >
                        <div className=" px-2 py-4 lg:p-6 shadow-md h-[100%]">
                            <h3 className="text-4xl font-bold text-white">
                                {card.title}
                            </h3>
                            <p className="mt-3 text-[#0b1f5c]">
                                {card.p}
                            </p>
                            <a
                                href="#"
                                className="inline-block text-sm mt-4 px-3 py-2 font-medium bg-white rounded-2xl text-[#0b1f5c]"
                                >
                                    Read More
                            </a>
                        </div>
                    </div>
                ))}


              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Problem