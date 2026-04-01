"use client"

import { useParams } from "next/navigation";
 
 function topics(){
    const myinfo =  useParams ();
    console.log(myinfo)
    return(
        <>
        <h2>Topic Name is :- {myinfo.mytopics} </h2>
        </>
    )

}

export default topics;