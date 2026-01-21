const Header = () => {
  return (
    <div className="header flex justify-between border-2 border-orange-200 bg-gradient-to-r from-orange-50 via-white to-amber-50 shadow-md">
      <div className="logo-container">
        <img className="logo w-20" src="logo.webp" alt="Restaurant logo" />
      </div>

      <div className="nav-items px-5">
        <ul className="flex px-5 h-full items-center">
          <li className="p-2.5 m-2.5 text-slate-700 font-semibold rounded-lg hover:bg-orange-100 hover:text-orange-700 transition-colors duration-200 cursor-pointer">
            Home
          </li>
          <li className="p-2.5 m-2.5 text-slate-700 font-semibold rounded-lg hover:bg-orange-100 hover:text-orange-700 transition-colors duration-200 cursor-pointer">
            About
          </li>
          <li className="p-2.5 m-2.5 text-slate-700 font-semibold rounded-lg hover:bg-orange-100 hover:text-orange-700 transition-colors duration-200 cursor-pointer">
            Contact us
          </li>
          <li className="p-2.5 m-2.5 font-semibold rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors duration-200 cursor-pointer shadow-sm">
            Cart
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
