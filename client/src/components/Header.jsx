const Header = () => {
    return (
        <div className="header flex justify-between border-2">
            <div className="logo-container">
                <img className="logo w-20" src="logo.webp" alt="Restaurant logo" />
            </div>
            <div className="nav-items px-5">
                <ul className="flex px-5 h-full items-center">
                    <li className="p-2.5 m-2.5">Home</li>
                    <li className="p-2.5 m-2.5">About</li>
                    <li className="p-2.5 m-2.5">Contact us</li>
                    <li className="p-2.5 m-2.5">Cart</li>
                </ul>
            </div>
        </div>
    )
}

export default Header;