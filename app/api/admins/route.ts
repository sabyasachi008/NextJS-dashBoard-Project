export async function GET() {

    return Response.json({
        admins:[
            {id:1, name:"Roshan Singh Sodhi"},
            {id:2, name:"Lokesh Kanaraj Singh"}
        ]
    })
}