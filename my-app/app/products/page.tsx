import Link from "next/link";


interface ProductsPageProps {
    searchParams: {
        topics?: string;
        sort?: string;
    }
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

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
    const { topics, sort } = await searchParams;

    let filtered = products;

    if(topics) {
        filtered = filtered.filter(product => product.topics === topics);
    }

    if ( sort === "asc") {
        filtered = [...filtered].sort((a,b) => a.name.localeCompare(b.name));
    }

    return(
        <div>
            <h1>Products Page</h1>

            <div style={{display:"flex", gap:12}}>
                <Link href="/products">All</Link>
                <Link href="/products?topics=Shopify">Shopify</Link>
                <Link href="/products?topics=Wordpress">Wordpress</Link>
                <Link href="/products?topics=React Frameworks">React Frameworks</Link>
                <Link href="/products?sort=asc">Sort A-Z</Link>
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

         
        </div>
    )
}