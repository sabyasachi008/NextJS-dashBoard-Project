
export async function GET() {

    return Response.json( {
        users:[
            {id:1, name:"Repu Repu"},
            {id:2, name:"Ramesh suresh"},
        ]
    })
}