function Header() {
  return (
    // <header className="sticky top-0 z-50 h-16 border-b border-yellow-500 bg-black shadow-lg">
    // <header className="sticky top-0 z-50 h-[72px] border-b border-yellow-500 bg-black shadow-lg backdrop-blur-sm">
    <header className="sticky top-0 z-50 h-[72px] border-b border-yellow-500/30 bg-black/95 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
         <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 to-yellow-500 font-black text-black shadow-[0_0_25px_rgba(250,204,21,0.35)] transition-all duration-300 hover:scale-110">
  GMC
</div>

          <div>
            {/* <h1 className="text-base md:text-lg font-bold text-white"> */}
            <h1 className="bg-gradient-to-r from-white via-yellow-100 to-yellow-300 bg-clip-text text-base font-bold text-transparent md:text-lg">
              Get Me Cab
            </h1>

            <p className="text-xs tracking-wider text-gray-400 uppercase">
              Admin Panel
            </p>
          </div>
        </div>

        {/* Right Side */}
        
{/* Right Side */}
<div className="flex items-center gap-4">

  <div className="hidden text-right md:block">
    <p className="text-sm font-medium text-white">
      Welcome Back
    </p>

    <p className="text-xs text-yellow-300">
      Super Admin
    </p>
  </div>

  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 font-bold text-black shadow-[0_0_20px_rgba(250,204,21,0.35)] ring-2 ring-yellow-300 transition-all duration-300 hover:scale-110">
    D
  </div>

</div>
      </div>
    </header>
  );
}

export default Header;