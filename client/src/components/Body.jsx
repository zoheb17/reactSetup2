import Card from "./Card"
import restaurants from "./data"

const Body = () => {
    const restlist=restaurants
    return (
        <>
            <div className="text-center">
                <form action="">
                <input type="text" className="border rounded-xl p-2 m-2" placeholder="serch for food"/>
                <button type="submit">Search</button>
                </form>
                
                <div className="flex flex-wrap m-2 p-2 gap-4  justify-around">

                  {
                    restlist.map((restaurant,index)=>(
                        <Card key ={index} resData={restaurant}/>
                    ))
                  }




                </div>
            </div>
        </>
    )
}

export default Body