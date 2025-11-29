import React from 'react';
import { logo } from './assets';
import { play } from './assets'
import { apple } from './assets'
import { gradi } from './assets'
import { lock } from './assets'
import { pen } from './assets'
import { rename } from './assets'
import { mob } from './assets'
import { cir } from './assets'
import { download } from './assets'
import { mob2 } from './assets'
import { wave } from './assets'






import './index.css';


const App = () => {
  return (
    <>
      {/* // Header */}
      <div className='bg-[#fff] sticky top-0 z-50 ' id='home'>
        <div className="flex items-center p-10 justify-between ml-20 mr-20 font-popins pb-[20px] pt-[30px] ">
          <div>

            <img src={logo} alt="" className='ml-35' />
          </div>
          <div className='text-base text-[#777b92]  cursor-pointer'>
            <ul className='flex items-center'>
              <li className='relative group'>
                <a href="#" className='relative group ml-16 hover:text-[#e94fca] hover:underline underline-offset-8 hover:decoration-[#e94fca] transition'>Home</a>
                <ul className="absolute top-[50px] left-[100px] w-[200px] bg-[#1c265c] text-white  shadow-lg py-2 px-2 
                 opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                 transition-all duration-1000">
                  <li>

                    <a href="#" class="block px-4 py-2 hover:bg-white hover:text-[#1c265c]">Home One</a>
                  </li>
                  <li>
                    <a href="#" class="block px-4 py-2 hover:bg-white hover:text-[#1c265c]">Home Two</a>
                  </li>


                  <li className="relative group/sub">
                    <a href="#" className="block px-4 py-2 hover:bg-[#fff] hover:text-[#1c265c] flex justify-between items-center">
                      Header Versions

                    </a>

                    {/* Sub Dropdown */}
                    <ul className="absolute top-0 left-full w-48 bg-[#1c265c] text-white rounded-md shadow-lg py-2 
                           opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible
                           transition-all duration-200">
                      <li><a href="#" className="block px-4 py-2 hover:bg-[#fff] hover:text-[#1c265c]">Header One</a></li>
                      <li><a href="#" className="block px-4 py-2 hover:bg-[#fff] hover:text-[#1c265c]">Header Two</a></li>
                    </ul>

                  </li>
                </ul>
              </li>



              <li><a href="#features" className='ml-16 hover:text-[#e94fca] hover:underline underline-offset-8 hover:decoration-[#e94fca] transition'>Features</a></li>
              <li><a href="#" className='ml-16 hover:text-[#e94fca] hover:underline underline-offset-8 hover:decoration-[#e94fca] transition'>Pricing</a></li>
              <li><a href="#" className='ml-16 hover:text-[#e94fca] hover:underline underline-offset-8 hover:decoration-[#e94fca] transition'>Testimonials</a></li>

              <li className='relative group'>
                <a href="#" className='ml-16 hover:text-[#e94fca] hover:underline underline-offset-8 hover:decoration-[#e94fca] transition'>Blog</a>
                <ul className="absolute top-[80px] left-[100px] w-[200px] bg-[#1c265c] text-white  shadow-lg py-2 px-2 
                 opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                 transition-all duration-1000">
                  <li>

                    <a href="#" class="block px-4 py-2 hover:bg-white hover:text-[#1c265c]">Blog Page</a>
                  </li>
                  <li>
                    <a href="#" class="block px-4 py-2 hover:bg-white hover:text-[#1c265c]">Blog Details</a>
                  </li>
                </ul>
              </li>
              <li><a className='border border-solid border-[#ffd6f3]  p-4  ml-16 py-[11px] px-[38px] text-[#e94fca] mr-17' style={{ boxShadow: "0 15px 30px 0 rgba(233, 79, 202, .1)" }}>Login</a></li>
            </ul>

          </div>
        </div>
      </div>


      {/* // Body */}
      <div className='flex ml-32 mt-[180px] font-roboto'>
        <div className='z-[1]'>
          <h3 className='text-6xl text-[#273167] font-medium leading-[70px] mb-[40px] leading-[70px] '>
            Best Mobile App <br />
            Template for your <br />
            Business
          </h3>
          <p className='text-[#777b92] text-lg leading-[34px] mb-[40px] leading-[34px]'>
            Excepteur sint occaecat cupidatat non proident sunt in <br />
            culpa qui officia deserunt mollit lorem ipsum anim id est <br />
            laborum perspiciatis unde.
          </p>
          <div className='flex text-[#777b92] text-lg font-medium'>
            <div className='leading-[1em] flex border border-[#eaeaea] pt-[22.5px] pr-[40px] pb-[22.5px] pl-[40px] shadow-[0_15px_30px_0_rgba(119,123,146,0.1)] rounded w-[230px] h-[80px]  justify-start' >
              <img src={play} alt="" className='h-[40px] w-[40px]' />
              <a href="#" className='ml-[5px]'>Get in <b>Google Play</b></a>
            </div>
            <div className=' leading-[1em] flex ml-[20px] border border-[#eaeaea] pt-[22.5px] pr-[40px] pb-[22.5px] pl-[40px] shadow-[0_15px_30px_0_rgba(119,123,146,0.1)] rounded w-[230px] h-[80px]' >
              <img src={apple} alt="" className='h-[40px] w-[35px]' />
              <a href="#" className='ml-[5px]'>Get in <br /> <b>Play Store</b></a>
            </div>
          </div>
        </div>
        <div className='mt-[-130px] mr-[100px] animate-float z-[-1] '>
          <img src="https://opins-react.vercel.app/_next/static/images/banner-moc-1-1-8be7fe878e76daaf9823cda7275d9904.png" alt="" />
        </div>
      </div>
      {/* below body */}
      <div className=' mt-[80px] font-roboto font-roboto'>
        <div className='font-[16px] tracking-[4px] text-[#777b92] text-center font-semibold mb-[80px]'>
          <h3>NUMBER SPEAKS EVERYTHING</h3>
        </div>
        <div className='justify-evenly flex mb-[100px]'>
          <div className='text-center'>
            <h3>
              <span className='font-extralight text-[60px]'>4789</span>
            </h3>
            <p className='tracking-[2px] text-[#777b92] font-medium text-[14px]'>DOWNLOADS</p>
          </div>
          <div className='text-center'>
            <h3>
              <span className='font-extralight text-[60px]'>6400</span>
            </h3>
            <p className='tracking-[2px] text-[#777b92] font-medium text-[14px]'>LIKES</p>
          </div>
          <div className='text-center'>
            <h3>
              <span className='font-extralight text-[60px]'>900</span>
            </h3>
            <p className='tracking-[2px] text-[#777b92] font-medium text-[14px]'>5 STAR RATING</p>
          </div>
          <div className='text-center'>
            <h3>
              <span className='font-extralight text-[60px]'>266</span>
            </h3>
            <p className='tracking-[2px] text-[#777b92] font-medium text-[14px]'>AWARDS</p>
          </div>

        </div>
      </div>

      {/* below body */}
      <div className='bg-[#fff7fa] font-roboto' id="features">


        <div className='w-full py-24  text-center font-roboto'>
          <div className="flex justify-center mb-[50px]">
            <img src={gradi} alt="" />
          </div>
          <div className='text-[#273167] font-light text-[48px]'>
            <h2><b>Effective tools <br />
              busy administrators.</b></h2>
          </div>
        </div>
        <div className='flex justify-evenly mr-[150px] ml-[150px]'>
          <div className=' border border-solid border-gray-300 rounded-lg bg-[#fff] p-[30px]'>
            <img src={pen} alt="" className='h-[80px]' />
            <h3 className='text-[#273167] text-[22px] leading-[34px] mt-[17px] mb-[35px] font-serif'>High Creative App Display</h3>
            <p className='text-[18px] text-[#777b92] leading-[34px]'>There are many variations of passages of lorem ipsum but majority have suffered.</p>
            <div className="mt-6">
              {/* Small Line */}
              <div className="w-8 h-[2px] bg-[#52c41a] mb-4"></div>

              {/* Read more */}
              <a href="#" className="text-[#0d1b4c] font-semibold text-sm tracking-wider">
                READ MORE
              </a>
            </div>
          </div>
          <div className=' border border-solid border-gray-300 rounded-lg bg-[#fff] p-[30px] ml-[30px]'>
            <img src={rename} alt="" className='h-[80px]' />
            <h3 className='text-[#273167] text-[22px] leading-[34px] mt-[17px] mb-[35px] font-serif'>High Creative App Display</h3>
            <p className='text-[18px] text-[#777b92] leading-[34px]'>There are many variations of passages of lorem ipsum but majority have suffered.</p>
            <div className="mt-6">
              {/* Small Line */}
              <div className="w-8 h-[2px] bg-[#d45ef7] mb-4"></div>

              {/* Read more */}
              <a href="#" className="text-[#0d1b4c] font-semibold text-sm tracking-wider">
                READ MORE
              </a>
            </div>
          </div>
          <div className=' border border-solid border-gray-300 rounded-lg bg-[#fff] p-[30px] ml-[30px]'>
            <img src={lock} alt="" className='h-[80px]' />
            <h3 className='text-[#273167] text-[22px] leading-[34px] mt-[17px] mb-[35px] font-serif'>High Creative App Display</h3>
            <p className='text-[18px] text-[#777b92] leading-[34px]'>There are many variations of passages of lorem ipsum but majority have suffered.</p>
            <div className="mt-6">
              {/* Small Line */}
              <div className="w-8 h-[2px] bg-[#f7b525] mb-4"></div>

              {/* Read more */}
              <a href="#" className="text-[#0d1b4c] font-semibold text-sm tracking-wider">
                READ MORE
              </a>
            </div>

          </div>
        </div>
        <div className="w-full overflow-hidden mt-20">
          <svg
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              fill="#fff"
              fillOpacity="1"
              d="M0,96L80,90.7C160,85,320,75,480,112C640,149,800,235,960,256C1120,277,1280,235,1360,213.3L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            ></path>
          </svg>
        </div>


      </div>


      {/* mob */}

      <div className='flex justify-evenly mt-[80px] font-r'>
        <div className='h-[900px] w-[900px] ml-[100px]'>
          <img src={mob} alt="" className='animate-float' />
        </div>
        <div className=' mt-[60px] '>
          <div>
            <img src={cir} alt="" />
          </div>
          <div className='text-[#273167] text-[46px] mt-[50px] font-normal font-serif'>
            <h2>Take a control on your <br />mobile app.</h2>
          </div>
          <div className='text-[#777b92] text-[24px] mb-[46px] mt-[50px]'>
            <p>Duis aute irure dolor in reprehenderit in voluptate
              velit esse cillum dolore eu fugiat nulla pariatur.</p>
          </div>
          <div>
            <ol class="list-none space-y-2">
              <li class="flex items-start text-[#777b92] text-[18px]">
                <span class="text-green-600 font-bold mr-2">✔</span>
                Refresing to get such a personal touch.
              </li>

              <li class="flex items-start text-[#777b92] text-[18px] mt-[10px]">
                <span class="text-green-600 font-bold mr-2">✔</span>
                Duis aute irure dolor in reprehenderit in voluptate.
              </li>

              <li class="flex items-start text-[#777b92] text-[18px] mt-[10px]">
                <span class="mr-2">✔</span>
                Velit esse cillum dolore eu fugiat nulla pariatur.
              </li>
            </ol>
          </div>
          <div className='mt-[46px] text-[#777b92] text-center border border-[#eaeaea] text-[18px] font-medium py-[16px] px-[42.5] shadow-[0_15px_30px_0_rgba(119,123,146,0.1)] w-[150px] hover hover:bg-[#e94fca] hover:text-[#fff] rounded'>
            <a href="#">Learn More</a>
          </div>

        </div>


      </div>
      <div class="w-[80%] mx-auto border-b border-[#eaeaea] my-12 mt-[-70px]"></div>


      {/* POWERFUL SECTION */}
      <div className="relative w-full overflow-hidden bg-cover bg-no-repeat bg-center mt-[100px] bg-[#f0f6fa]  ">
        <div className="ml-[120px] mr-[120px] flex relative z-10 mb-[20px]">
          {/* LEFT SIDE */}
          <div className="flex-col mt-[30px]">
            <img src={download} alt="" />

            <h2 className="text-[#273167] font-poppins text-[46px] leading-snug pr-40 pt-10 font-serif">
              Powerful tools for your customers.
            </h2>

            <p className="pr-30 pt-10 text-[24px] text-[#777b92] leading-[40px]">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur.
            </p>

            <ol className="list-none space-y-3 pt-10">
              <li className="flex items-start text-[#777b92] text-[18px]">
                <span className="text-[#ff4db8] font-bold mr-2">✔</span>
                Refresing to get such a personal touch.
              </li>
              <li className="flex items-start text-[#777b92] text-[18px]">
                <span className="text-[#ff4db8] font-bold mr-2">✔</span>
                Duis aute irure dolor in reprehenderit in voluptate.
              </li>
              <li className="flex items-start text-[#777b92] text-[18px]">
                <span className="text-[#ff4db8] font-bold mr-2">✔</span>
                Velit esse cillum dolore eu fugiat nulla pariatur.
              </li>
            </ol>

            <div className="mt-[46px] text-[#777b92] text-center border border-[#eaeaea] text-[18px] bg-[#fff] font-medium py-[16px] shadow-[0_15px_30px_0_rgba(119,123,146,0.1)] w-[150px] hover:bg-[#e94fca] hover:text-[#fff] rounded">
              <a href="#">Learn More</a>
            </div>
          </div>

          <img src={mob2} alt="" className="h-[600px] w-[1000px] animate-float" />
        </div>

        <div className="w-full overflow-hidden mt-20">
          <svg viewBox="0 0 1440 280" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              fill="#fff"
              d="M0,96L80,90.7C160,85,320,75,480,112C640,149,800,235,960,256C1120,277,1280,235,1360,213.3L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            ></path>
          </svg>
        </div>

      </div>
     






    </>
  );
};


export default App;