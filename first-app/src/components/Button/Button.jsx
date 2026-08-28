
"use client";   //This will convert this component into Client Side Rendering.

function Button() {

    function handleClick() {
        alert("Thanks for Contact.")
    }

return(
    <button className="p-2 rounded-xl bg-white text-black cursor-pointer"
            onClick={handleClick}>
        Contact Us
    </button>
)

}
export default Button;