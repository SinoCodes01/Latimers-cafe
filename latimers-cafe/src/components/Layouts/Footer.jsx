const Footer = () => {
  return (
    <footer className="bg-seafood-dark text-white">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold mb-4">Latimers Cafe</h3>
            <p className="text-gray-300 mb-4">
              Fresh seafood dining experience with harbor views. 
              Committed to sustainable sourcing and exceptional service.
            </p>
            <div className="flex space-x-4">
              {/* Social Media Icons */}
              {['Facebook'].map((social) => (
                <a key={social} href="https://www.facebook.com/share/1D8iGsSM84/" className="text-gray-300 hover:text-cyan-500 hover:font-bold transition duration-300">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>Latimers Landing</p>
              <p>East London, 5209</p>
              <p>South Africa</p>
              <p>073 257 2319</p>
              <p>LatimersCruiseCafe@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} Latimers Cafe. All rights reserved. Developed by SinoCodes</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;