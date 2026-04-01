
import Link from "next/link"
import { getAllArticleData } from "./mykdata"
export default function MyKnowledgeBase(){

    const accarticle = getAllArticleData()

    return(
        <>
          <h1>Get All Artcile for Knowledge Base Here</h1>

       <div className="container-fluid">
        <div className="row">
         {
            accarticle.map((postinfo, slug)=>
                <div key={slug} className="col-md-4">
                   <Link href={`./knowledgebase/${postinfo.slug}`}>
                   <h3 >{postinfo.title}</h3>
                   </Link> 
                </div>

            )
          }

        </div>
        </div>
          

        </>
    )
}