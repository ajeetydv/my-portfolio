import { Metadata } from "next";
import { getAllArticleData, getArticleBySlug, myposts } from "../mykdata";

type Props = {
  params:Promise<{slug:string}>,
//   params:{slug:string},
title:string,
}

export async function generateMetadata({params}:Props): Promise<Metadata> {
   
    const {slug} = await params;
    const post  = await getArticleBySlug(slug);

    if(!post){
       return{
        title:"Post Not Found"
       }
    }

    return{
        title:post.title,
        description:post.description,
        openGraph:{
            title:post.title,
            description:post.description,
            url:`http://localhost:3000/knowledgebase/${slug}`
        }
    }
}


export default async function MainArticleInfo({params}: Props) {
    const {slug} = await params;
    const post  = await getArticleBySlug(slug);


      if(!post){
       return(
       <>
          <h2>Post Not Found</h2>
       </>
       )
    }

    return(
        <>
          <div className="container-fluid">
            
                 <h2> {post.title}</h2>
                 <p>{post.content}</p>
                
          </div>
        </>
    )

}