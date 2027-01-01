import LogoHueType from "#/assets/logo.svg";

function Header() {
  return (
    <header className="border-b border-border">
      <div className="max-w-7xl mx-auto text-text p-2">
        <div className="flex items-center gap-1.5">
          <img
            src={LogoHueType}
            alt="Logo HueType"
            aria-hidden="true"
            width={32}
            height={32}
            draggable={false}
            className="size-8 object-contain block"
          />
          <span className="text-lg font-display font-bold">HueType</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
