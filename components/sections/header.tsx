export default function Header() {
  return (
    <header className="flex justify-between items-center px-5 md:px-[100px] py-6 md:py-[44px] relative z-10">
      <div className="text-white font-bebas text-[32px] md:text-[40px] font-normal">
        Kiagus
      </div>
      <nav className="hidden md:flex items-center gap-[37px]">
        <div className="text-white font-bebas text-[30px] cursor-pointer">About</div>
        <div className="text-white font-bebas text-[30px] cursor-pointer">Work</div>
        <div className="w-[141px] h-[47px] rounded-[10px] bg-[#292929] flex items-center justify-center cursor-pointer">
          <div className="text-white font-bebas text-[30px]">Get in Touch</div>
        </div>
      </nav>
      <div className="md:hidden text-white text-[24px] cursor-pointer">
        <i className="ti ti-menu-2"></i>
      </div>
    </header>
  );
}
