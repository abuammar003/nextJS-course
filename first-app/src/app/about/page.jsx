
import Clients from "@/components/Clients/Clients";


function About() {  


  

    return(
        <main className="flex flex-col items-center justify-center">
            <h1 className="text-3xl mb-2.5 font-bold">This is About Page</h1>

            <div className="flex-col justify-center items-center p-3">
                <h2 className="text-2xl font-bold mb-2.5 text-cyan-400">Our Clients.</h2>

                {/* Importing Clients Cards Component */}
                <Clients />

            </div>
     
        </main>
   
)
};

export default About;
