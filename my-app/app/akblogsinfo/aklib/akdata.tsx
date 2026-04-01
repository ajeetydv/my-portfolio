

export type Akinfo ={
    id:number,
    title:string,
    content:string,
    category:string,
    description:string,
    createdAt: string,
    slug:string
}

export const akdata = [
    {
        id:1, 
        title: "Avengers Age of Ultron",
        category:"age-of-ultron",
        description:" This explains the movie info of Avengers Age of Ultron",
        content:"This a basic info",
        createdAt:"26-02-2026",
    },

    {
        id:1, 
        title: "Avengers Age of Ultron",
        category:"age-of-ultron",
        description:" This explains the movie info of Avengers Age of Ultron",
        content:"This a basic info",
        createdAt:"26-02-2026",
    },


    {
        id:1, 
        title: "Avengers Age of Ultron",
        category:"age-of-ultron",
        description:" This explains the movie info of Avengers Age of Ultron",
        content:"This a basic info",
        createdAt:"26-02-2026",
    }
]
      
 
export const getCategory = ()=>{
    return ["All", ...new Set(akdata.map(b => b.category))]
} 