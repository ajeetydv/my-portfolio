
import Image from "next/image";
import imagethumb from "../images/ftcourses/1.jpg"
import imagethumbn from "../images/ftcourses/2.jpg"
import imagethumbw from "../images/ftcourses/3.jpg"
import Link from "next/link";
import Webhaeader from "../webcomponents/header/page";
export default function Blogs(){

    const myblogs = [
        {
            articalname:"wordPress-theme-development",
            blogmage:imagethumb, 
            title:"WordPress Theme Development",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"expressjs-folder-structure", 
            blogmage:imagethumbn, 
            title:"Express Js Folder Structure",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"Nodes Js Backend",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"Angular Js",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        
        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"Mongo DB",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"React Js",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"Shopify Theme Development",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

         {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"PHP Laravel",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"HeadLess CMS",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"Shopify POS Development",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"Next JS Latest UI/UX Library",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },

        {
            articalname:"node-js-backend", 
            blogmage:imagethumbw, 
            title:"API Development",
            article:'Classic Development includes custom PHP file with file structure that requires creating functions',
            excerpt:"Classic Development includes custom PHP file with file structure that requires creating functions..."
        },
        
        
    ]
  
    return(
        <>
        <div className="wht">
            <Webhaeader/>
        </div>
        
        <section className="cmm-sct">
          <div className="container-fluid">
           <div className="blogs-cards">
               <div className="row">
                {
                    myblogs.map((infocart)=>(
                       <div className="col-md-3" key={infocart.title}>
                        <Link href={`blogs/${infocart.articalname}`} >
                        <Image src={infocart.blogmage} alt="blog-thumbs" />
                        <h2>{infocart.title}</h2>
                        </Link>
                        </div>
                       
                    ))
                }
                
                   
               </div>
           </div>

         </div>
        </section>
         
        </>
    )
}