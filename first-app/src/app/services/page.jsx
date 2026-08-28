import Link from "next/link"


export default function Services() {

    return(
        <section className="flex flex-col items-center justify-center">

            <h1 className="text-3xl font-bold mb-6">Services Page</h1>

            <div className="">
                <ul className="flex text-xl text-cyan-400 flex-col gap-3.5">
                    <li><Link href="/services/frontend-development"> Frontend Development</Link></li>
                    <li><Link href="/services/backend-development" >Backend Development</Link></li>
                    <li>Website Development</li>

                </ul>
            </div>

        </section>
    )
} 