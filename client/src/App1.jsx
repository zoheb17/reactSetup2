import { useState,useEffect} from "react";

const App1=()=>{
    const[count,update]=useState(0)
    const[age,setage]=useState(0)
    // count =0

    // 1st useEffect (()=>{})

    // 1.useEffect(()=>{
    //         console.log("hi i am first step")
            //    i will come first on page 
            // i will  also come on when a state or variable chages 
    //     })




    // 2nd 
    // useEffect(()=>{},[])

    // useEffect(()=>{
    //     console.log("i am from second method ")
    // },[])
    // once on a page loads 

    // if you keep an empty array =>dependecy arrays 
    // if ll only come once render only once when on page load 



    // 3rd 

    // useEffect(()=>{},[count])


    useEffect(()=>{
        console.log("hello from third meyhod ")
    },[count])

    // 1. it will come alwasys on a page load/reload 
    // 2.and it will also come when there is change is state 
    // which has a variable change in dependencey 


     
 return(
    <>
    <h1>hello world </h1>
    <p>count:{count}</p>

    <button className="bg-blue-500 text-white text-xl font-bold rounded-xl p-2 m-2 " onClick={()=>update(count+1)}>
        add 1
    </button>

     <button className="bg-blue-500 text-white text-xl font-bold rounded-xl p-2 m-2 " onClick={()=>update(count-1)}>
        add 1
    </button>
    
    </>
 )



}

export default App1