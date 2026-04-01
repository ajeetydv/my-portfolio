import Link from "next/link";

interface Topicinfo{
     params:{mytopics:string},
     searchParams: {
        topics?: string;
        name?:string;
        sort?: string;
    },
   
 }


 const products = [
    {
        id:1,
        name:"React JS",
        topics:"React Frameworks",
    },
    {
        id:2,
        name:"Shopify Store Management",
        topics:"Shopify",
    },

    {
        id:3,
        name:"Shopify Store Setup",
        topics:"Shopify",
    },

    {
        id:4,
        name:"Shopify Liquid Theme Development",
        topics:"Shopify",
    },

    {
        id:5,
        name:"Shopify POS Development",
        topics:"Shopify",
    },

    {
        id:6,
        name:"Wordpress Theme Development",
        topics:"Wordpress",
    },
    {
        id:7,
        name:"Wordpress Headless API Development",
        topics:"Wordpress",
    },
    {
        id:8,
        name:"Wordpress Elementor Topics",
        topics:"Wordpress",
    },
    {
        id:9,
        name:"Next Js",
        topics:"React Frameworks",
    }
]


async function topics({params, searchParams}:Topicinfo){
    const myinfo = await params;
    console.log(myinfo)

    const { topics, sort } = await searchParams;

    const searchmeter = await searchParams;
    console.log(searchmeter)

    let filtered = products;

    if(topics) {
        filtered = filtered.filter(product => product.topics === topics);
    }

    if ( sort === "asc") {
        filtered = [...filtered].sort((a,b) => a.name.localeCompare(b.name));
    }

    return(
        <>
        <h2>Topic Name is :-{myinfo.mytopics} </h2>
       <h2>Current Topic Name :- {topics || "All"}</h2>

         <div style={{display:"flex", gap:12}}>
                <Link href="?topics">All</Link>
                <Link href="?topics=Shopify">Shopify</Link>
                <Link href="?topics=Wordpress">Wordpress</Link>
                <Link href="?topics=React Frameworks">React Frameworks</Link>
                <Link href="?sort=asc">Sort A-Z</Link>
            </div>
          

            <p>
                Current Filter: <b>{topics || "All"}</b> | Sort:{" "}
                <b>{sort || "Default"}</b>
            </p>

            <ul>
                {filtered.map(product => (
                    <li key={product.id}>{product.name} - {product.topics}</li>
                ))}
            </ul>


        </>
    )

}

export default topics;