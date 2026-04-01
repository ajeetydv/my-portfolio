"use client"
import { useSearchParams } from "next/navigation";

export default function searchClient(){
    const searchQuery = Object.fromEntries( useSearchParams().entries());
    console.log(searchQuery)
    return(
        <>
          <h1>This is For Client Side SearchParams</h1>
        </>
    )
}