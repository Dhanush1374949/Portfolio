import { useState } from "react"
import { CiMenuKebab } from "react-icons/ci"
import { FcAbout } from "react-icons/fc";
import { GoProject} from "react-icons/go";
import { IoMdContact , IoMdHome} from "react-icons/io";


export default function Navbar(){
  const[toggleMenu, setToggleMenu]=useState(false);
    return(
        <div>
          <header className="flex justify-between fixed top-0 md:static items-center p-4 md:px-11  w-full bg-primary text-white">
            <name className="font-bold">
                <a href="/">Dhanush M</a>
            </name>
            <nav className="hidden md:block">
            <ul  className=" nav flex gap-11 items-center  font-semibold">
                <li><IoMdHome/><a href="/">Home</a></li>
               <li> <FcAbout/><a href="#about">About</a></li>
                <li><GoProject/><a href="#projects">Project</a></li>
                <li><IoMdContact/><a href="#contact">Contact</a></li>


            </ul>
            </nav>
            
            {toggleMenu && <nav  className="md:hidden mobileNav">
            <ul onClick={()=>setToggleMenu(!toggleMenu)} className="nav flex flex-col gap-5 font-semibold">
                <li><a href="/"><IoMdHome/>Home</a></li>
                <li><a href="#about"><FcAbout/>About</a></li>
                <li><a href="#projects"><GoProject/>Project</a></li>
                <li><a href="#contact"><IoMdContact/>Contact</a></li>

            </ul>
            
            </nav>}
            <button onClick={()=>setToggleMenu(!toggleMenu)} className="md:hidden"><CiMenuKebab size={20}/></button>
          </header>
        </div>
    )
}


