"use client";  //Ye line likhna compulsory hai, Agar hum Client Side Rendering karna chahte hai to. (Ye line sirf React.js me hi likhte hai, Next.js me nahi likhte hai.)

import {useState, useEffect} from "react";       //Importing Hooks (Like React.js);

// Data ki type Declare Karna Padta hai.
const client = {
    id: Number,
    name: String,
    username: String
}


//Koi bhi data Fetch karne ke liye us Component ko async banana padta hai.
 function Clients () {

    let [clientsData, setClientsData] = useState([]);


    useEffect(() => {
        async function fetchData() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            let clients = await response.json();
            setClientsData(clients);
        }
        
        fetchData();
    }, [clientsData]);  //Dependency Array, Agar ye empty hai to ye sirf ek bar hi run hoga, Agar isme koi variable hai to ye us variable ke change hone par run hoga.

    return(
        <div className="flex flex-row flex-wrap p-2.5 gap-x-3 gap-y-5">
            {/* {clients.map((client) => ( */}
            {clientsData.map((client) => (
                <div className="flex flex-col bg-gray-500 py-4 px-6 rounded-sm gap-2"
                     key={client.id}>
                    <h3 className="text-xl mb-1">
                        <span className="text-cyan-100">Name:</span> {client.name}
                    </h3>
                    <p className="text-lg"> 
                        <span className="text-cyan-100">Username:</span> {client.username}
                    </p>
                </div>
            ))}
        </div>
    
)};
export default Clients;