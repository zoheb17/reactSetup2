import { useState } from "react";
import Card from "./Card";
import restaurants from "./data";
const Body = () => {
    const [resList,setResList] = useState(restaurants) 
    return (
        <>
            <div className="">
                <div className="p-2.5 text-center">
                    <button className="border p-2 cursor-pointer rounded-xl" onClick={()=>{
                      setResList(resList.filter((res)=>res.avgRating > 4).sort((a,b)=>b.avgRating - a.avgRating))                                                          
                    }}
                        >Top Rated Restaurant</button>
                </div>

                {/* <div className="p-2.5 text-center">
                    <button className="border p-2 cursor-pointer rounded-xl" onClick={()=>{
                      setResList(resList.filter((res)=>res.avgRating < 3))
                    }}
                        >least Rated Restaurant</button>
                </div> */}
                <div className="flex flex-wrap justify-evenly mb-2 p-2">
                {
                    resList.map((restaurant,index)=>(
                        <Card key={index} resData={restaurant}/>
                    ))
                }
                </div>
            </div>
        </>
    )
}
export default Body;