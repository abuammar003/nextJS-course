// Next.js Uses Server Side Rendering by Default, if we want Client Side Rendering then We need to Defined it. (Such as=>  "use client") on Top.

import Button from "@/components/Button/Button";


// "use client";     //This will convert this component into Client Side Rendering.
// Best way is making Client to only that component who needs not whole page. (e.g: Button)


function Contact() {

    // function handleClick() {
    //     alert("Thanks for Contact!");
    // }

    return(
        <main className="flex flex-col items-center justify-center">
            <h1 className="text-3xl mb-3 font-bold">Contact Page</h1>

            {/* This Button/anything Where user interacts like this/events will NOT work Untill we defined that Component as a Client Side Rendering. */}
            {/* <button className="p-2 rounded-xl bg-white text-black cursor-pointer"
                onClick={handleClick}>
                Contact Us
            </button> */}


            {/* Button Component */}
            <Button />

        </main>
    );
}
export default Contact;