import React, { useContext } from 'react'
import ModeContext from './ModeContext';
import './Home.css'
import img1 from './assets/img1.jpg'


function Home() {

  const { mode } = useContext(ModeContext);

  return (
    <>
      <div className={`${mode ? 'bg-white text-black' : 'bg-[#121212] text-white'}`}>

        <div id='home' className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col justify-center items-center gap-4">


          <div className="relative size-50 flex justify-center items-center">
            <div className="absolute size-34 sm:size-50 animate-spin blur-[5px] rounded-full bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700"></div>
            <img className="size-32 sm:size-48 rounded-full z-1" src={img1} alt="img1" />
          </div>


          <p className='text-2xl slide-text'>Hi! I'm <span className='font-bold text-orange-500'>Deepak Kumar</span>.</p>
          <p className='text-2xl font-bold text-orange-500 slide-text'>Full Stack Developer(MERN) Based In India.</p>
          <p className='slide-text'>I’m a passionate and detail-oriented web developer with a strong focus on building fast, responsive, and user-friendly
            websites and applications. I specialize in front-end development using <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b>, <b>React</b>,
            and modern frameworks, and I’m also comfortable working with back-end technologies like <b>Node.js</b>,<b>Express.js</b>, <b>Next.js</b>, and <b>MongoDB</b>.
          </p>
          <a href='#contact' className='px-10 py-2 rounded-full bg-gradient-to-r from-orange-400 to-gray-300 cursor-pointer font-bold hover:text-white duration-[0.5s] slide-text'>Hire Me</a>
        </div>
      </div>
    </>
  )
}

export default Home