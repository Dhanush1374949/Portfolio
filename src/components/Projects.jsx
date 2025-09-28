import port from '../assets/port.jpg'
import tempQ from '../assets/tempQ.jpg'
import kita from '../assets/kita.png'
import tuf from '../assets/tuf.png'
import { FaGithub ,FaBehance } from "react-icons/fa";

export default function Project() {
    return (
        <section id='projects' className=" bg-primary px-12 md:py-20 md:px-26 gap-10 text-white  ">
            <h1 className="font-heroFont text-3xl">My Projects</h1>
            <p className="mt-5">Here are some of the projects I've worked on:</p>
            
                <div className="card"> 
                    <div className="card1">
                        <img src={port} alt="img" width={"300px"} height={"200px"}/>
                        <h3 className='font-heroFont'>Project 1</h3>
                        <h4>Portfolio website</h4>
                        <p><b>Description:</b> <br/>
                         Developed a fully responsive e-commerce platform for Laura Cosmetics with elegant UI, intuitive navigation, product categorization, and secure checkout for a seamless beauty and skincare shopping experience.</p>
                         <button  onClick={ () => window.open('https://github.com/Dhanush1374949/Dort-folio', '_blank')}  className="btnProject"><FaGithub/></button>
                    </div>
                    <div className="card1">
                        <img src={tempQ} alt="img" width={"300px"} height={"200px"}/>
                        <h3 className='font-heroFont'>Project 2</h3>
                        <h4>E-commerce website</h4>
                        <p><b>Description:</b> <br/>
                          Built a responsive e-commerce platform for Laura Cosmetics with elegant UI, intuitive navigation, and secure checkout for beauty and skincare products.    </p>                     <button  onClick={ () => window.open('https://www.behance.net/gallery/230664095/Laura-Skin-Care-Product', '_blank')} className="btnProject"><FaBehance/></button>

                    </div>
                    <div className="card1">
                        <img src={kita} alt="img" width={"300px"} height={"200px"}/>
                        <h3 className='font-heroFont '>Project 3</h3>
                        <h4>Kita Search</h4>
                        <p><b>Description:</b> <br/>
                        Kita Search App is a fast, responsive web app built with Vite , React , and Tailwind CSS . Search online and view results with text, images, and links. Features real-time search , responsive design , and RapidAPI  for state management</p>
                         <button onClick={ () => window.open('https://github.com/Dhanush1374949/Kita-Search', '_blank')} className="btnProject"><FaGithub/></button>

                    </div>
                   
                    
                    <div className="card1">
                        <img src={tuf} alt="img" width={"300px"} height={"200px"}/>
                        <h3 className='font-heroFont '>Project 4</h3>
                        <h4>Fitness app</h4>
                        <p><b>Description:</b> <br/>
                        Fittuf is a modern, responsive fitness web app built entirely with React. It helps users explore workouts, track fitness goals, and stay motivated with an intuitive interface and smooth interactions.
                         </p>
                         <button onClick={ () => window.open('https://github.com/Dhanush1374949/FITTUFapp', '_blank')} className="btnProject"><FaGithub/></button>

                    </div>
                    </div>
                    
                
            </section>
       
    );
}
