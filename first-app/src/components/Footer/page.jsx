function Footer() {

    const date = new Date().getFullYear();

  
  return (
    <footer className="border-t-2 border-gray-300 p-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        
        <h2 className="font-semibold"> 
          First Next.js App
        </h2>

        <p className="text-gray-500 text-sm">
          © {date} First App. All rights reserved.
        </p>

        <nav>
          <ul className="flex items-center gap-5 text-sm">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/services">Services</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </nav>

      </div>
    </footer>
  );
}

export default Footer;