
// interface Topicinfo{
//     params:{mytopics:string},
// }

interface Topicinfo{
     params:{mytopics:string},
 }

async function topics({params}:Topicinfo){
    const myinfo = await params;
    console.log(myinfo)
    return(
        <>
        <h2>Topic Name is :-{myinfo.mytopics} </h2>
        </>
    )

}

export default topics;