import Link from "next/link";

function Navbar() {

return(
    <header className="flex justify-between items-center border-b-2 border-gray-300 p-4">

      <h1>First App</h1>

      <nav>
        <ul className="flex items-center gap-5">
          <li>
            <Link href="/">Home</Link>
          </li>

          <li>
            <Link href="/about">About</Link>
          </li>

          <li>
            <Link href="/services">Services</Link>
          </li>

          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
)

}
export default Navbar;