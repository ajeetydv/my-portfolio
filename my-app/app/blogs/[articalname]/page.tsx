import Webhaeader from "@/app/webcomponents/header/page";

interface BlogsPageProps{
    params:{
        articalname:string
    }
}

const BlogData : Record<string, {title:string, content:string}> = {

    "wordPress-theme-development":{
      "title":"WordPress Theme Development",
      "content":`Classic Development includes 
      custom PHP file with file structure that requires creating functions and registering them to access various part of theme like header, footer, menu items on heade page content along with some theme customization options like header image, background image.`,
      
    },

    "expressjs-folder-structure":{
      "title":"Express Js Folder Structure",
      "content":`For Example if you have folder name like newbackend then enter the following command in terminal.`,
      
    },

    "node-js-backend":{
      "title":"Express Js Folder Structure",
      "content":`For Example if you have folder name like newbackend then enter the following command in terminal.`,
      
    }
}

export default async function BlogDetailsPage({params}:BlogsPageProps) {
    const {articalname} = await params

    const blog = BlogData[articalname];
    console.log(blog)

    if(!blog){
        return(
            <h1>Blog Not Found</h1>
        )
    }

    return(
        <>
        <Webhaeader/>
        <section className="cmm-sct">
            <div className="container-fluid">
                 <h2>
            {blog.title}
          </h2>
          <p>{blog.content}</p>
            </div>
        </section>
          
        </>
    )
    
}