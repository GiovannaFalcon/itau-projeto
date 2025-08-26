import Image from "next/image";

import ItemMenu from "@/components/ItemMenu";
import Search from "@/components/Search";

import Logo from "@/assets/logo.svg";
import IconUser from "@/assets/icon-user.svg";

export function Header() {
  return (
    <header className="relative flex items-center w-full h-20 bg-[#EC7000]">
      <div className="absolute top-0 right-0 bg-[#106EB0] h-full w-[19%] z-0"></div>
      <div className="flex items-center justify-between w-full max-w-[1246px] px-[15px] mx-auto">
        <div
          className="flex flex-1 items-center justify-between
        "
        >
          <div className="flex items-center gap-14 ">
            <Image src={Logo} alt="Logo" />
            <ul className="flex items-center gap-12">
              <li>
                <ItemMenu name="Para você" />
              </li>
              <li>
                <ItemMenu name="Para empresas" />
              </li>
              <li>
                <ItemMenu name="Serviços" />
              </li>
              <li>
                <ItemMenu name="Ajuda" />
              </li>
            </ul>
          </div>
          <Search />
        </div>
        <button className="flex items-center gap-4 bg-[#106EB0] h-20 pl-10 z-10">
          <Image src={IconUser} alt="Icon User"/>
          <span className="text-white font-bold">Acessar conta</span>
        </button>
      </div>
    </header>
  );
}
