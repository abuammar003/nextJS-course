import Navbar from "@/components/Navbar/page";
import Footer from "@/components/Footer/page";
import "./globals.css";



export default function RootLayout({ children }) {
  return (
    <html className="flex h-screen flex-col overflow-auto">
      
 
      <body className="min-h-full min-w-full flex flex-col">
        
        <Navbar /> 
        
        <div className="min-h-screen p-4">
          {children}
        </div>

        <Footer />
        </body>
    </html>
  );
}
