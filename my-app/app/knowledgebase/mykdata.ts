export type MyArticle ={
    slug:string
    title:string,
    description:string,
    content:string
}



export const myposts: MyArticle[] = [
    {
        slug:"learn-management",
        title:"Learn Masters",
        description:"This info is only for masters graduate",
        content:"The Article was published on TOI on september 2024 to educate the people of India"
    },
    {
        slug:"learn-cyber-sequrity",
        title:"Cyber Attack in 2019",
        description:"This info is after the covid-19 attack from china to Indian Defence System",
        content:"On september 2019 the enormous impact from China to world created a panic along with some cyber fraud inside intelligence of Defence System."
    }
]

export function getAllArticleData(){
    return myposts;
}

export function getArticleBySlug(slug:string):MyArticle | undefined{
    return myposts.find(mypost => mypost.slug === slug)
}