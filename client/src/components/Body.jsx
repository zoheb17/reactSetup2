import { useState } from "react";
import Card from "./Card";
import restaurants from "./data";
import axios from "axios";
import { useEffect } from "react";
const Body = () => {
    const [resList, setResList] = useState(restaurants)
    const [insearch, setsearch] = useState('')


    const [search, setSearch] = useState("Biryani")

    async function apicall() {
        try {

            let response = await axios.get(`https://www.swiggy.com/dapi/restaurants/search/v3?lat=17.3974397&lng=78.4489062&str=${search}&trackingId=undefined&submitAction=ENTER&queryUniqueId=28a781b7-c1f3-18fe-481d-d7de175d92ad&selectedPLTab=RESTAURANT`
            );
            const totalRes =
                response.data.data.cards[0].groupedCard.cardGroupMap.RESTAURANT.cards;
            const finalRes = totalRes.map((x) => x.card.card.info)
            console.log(finalRes)
            setResList(finalRes)



        } catch (error) {
            console.log(error)
        }

    }
    useEffect(() => {
        apicall()
    }, [])


    function incardSearch() {
        try {
            let filtered = resList.filter((x) => x.name.toLowerCase().includes(insearch.toLowerCase()));
            setResList(filtered)

        } catch (error) {

        }

    }
    return (
        <>
            <div className="">
                <div className="p-2.5 text-center">
                    <button className="border p-2 cursor-pointer rounded-xl" onClick={() => {
                        setResList(resList.filter((res) => res.avgRating > 4).sort((a, b) => b.avgRating - a.avgRating))
                    }}
                    >Top Rated Restaurant</button>
                </div>
                <input
                    className="border border-pink-300 rounded-full px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-pink-400 transition placeholder-gray-500"
                    placeholder="search food or restaurant"
                    type="text"
                    onChange={(e) => {
                        setSearch(e.target.value)
                    }}
                />
                <button
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-white 
             bg-linear-to-r from-orange-500 to-orange-600 shadow-md shadow-orange-500/30
             hover:from-orange-600 hover:to-orange-700 hover:shadow-orange-600/40
             active:scale-[0.98] active:shadow-orange-700/30
             focus:outline-none focus:ring-4 focus:ring-orange-300/60
             transition-all duration-200"
                    type="submit"
                    onClick={apicall}
                >
                    Search
                </button>

                <input
                    className="border border-pink-300 rounded-full px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-pink-400 transition placeholder-gray-500"
                    placeholder="search restaurant"
                    type="text"
                    onChange={(e) => {
                        setsearch(e.target.value)
                    }}
                />
                <button
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-white 
             bg-linear-to-r from-orange-500 to-orange-600 shadow-md shadow-orange-500/30
             hover:from-orange-600 hover:to-orange-700 hover:shadow-orange-600/40
             active:scale-[0.98] active:shadow-orange-700/30
             focus:outline-none focus:ring-4 focus:ring-orange-300/60
             transition-all duration-200"
                    type="submit"
                    onClick={incardSearch}
                >
                    Search
                </button>



                <div className="flex flex-wrap justify-evenly mb-2 p-2">
                    {
                        resList.map((restaurant, index) => (
                            <Card key={index} resData={restaurant} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}
export default Body;