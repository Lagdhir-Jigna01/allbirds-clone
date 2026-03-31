import React, { useRef } from 'react';
import "./App.css";
import { GoSearch } from "react-icons/go";
import { IoBagOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { TfiHelpAlt } from "react-icons/tfi";
import { CiInstagram } from "react-icons/ci";
import { CiParking1 } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import { FaTiktok } from "react-icons/fa";
import { CiYoutube } from "react-icons/ci";
import { CiCircleChevLeft } from "react-icons/ci";
import { CiCircleChevRight } from "react-icons/ci";

function App() {

  const sliderRef = useRef(null);

  // 2. Scroll Logic
  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 800; // Ek var ma ketlu scroll karvu che (px)
      if (direction === 'left') {
        sliderRef.current.scrollLeft -= scrollAmount;
      } else {
        sliderRef.current.scrollLeft += scrollAmount;
        behavior: 'smooth'
      }
    }
  };
  return (
    // <div>
    //   <div class="fixed top-0 left-0 w-full bg-black text-white text-[11px] md:text-xs md:font-semibold xl:text-sm py-2 text-center z-50 tracking-wide">
    //         Free Shipping on Orders over $75. Easy Returns.
    //       </div>
    // <header className="relative h-full rounded-3xl my-10 mx-5">

    // <div className="absolute">
    //   <img
    //     src="birds1.jpg"
    //     alt="Hero Background"
    //     className="w-full h-full object-cover rounded-4xl"
    //   />
    //   <div className="absolute inset-0 bg-black/20"></div>

    // </div>

    //     <div className="absolute w-full z-10">
    //       <nav className="top-5  my-15 mx-5">
    //       <div className="flex flex-row justify-between rounded-tl-lg rounded-tr-lg lg:rounded-xl bg-white border border-gray-300 items-center px-3 py-1 lg:py-3">
    //         <button className="flex flex-col gap-1 lg:hidden">
    //           <span className="w-3 border border-black-3"></span>
    //           <span className="w-3 border border-black-3"></span>
    //           <span className="w-1.5 border border-black-3"></span>
    //         </button>

    //         <img
    //           src="Allbirds_logo.png"
    //           alt="allbirds logo"
    //           className="h-8 w-auto"
    //         />

    //         <div className="hidden lg:block">
    //           <ul className="flex flex-row gap-8 items-center">
    //             <li className="text-[13px] font-semibold tracking-widest">MEN</li>
    //             <li className="text-[13px] font-semibold tracking-widest">WOMEN</li>
    //             <li className="text-[13px] font-semibold tracking-widest">SALE</li>
    //           </ul>
    //         </div>

    //         <div className="flex flex-row justify-center items-center gap-4 lg:text-[20px]">
    //           <a href="#" className="hidden lg:block text-[14px]  font-medium tracking-wide">About</a>
    //           <a href="#" className="hidden lg:block text-[14px] font-medium tracking-wide">ReRun</a>
    //           <GoSearch />
    //           <FiUser className="hidden lg:block"/>
    //           <TfiHelpAlt className="hidden lg:block"/>
    //           <IoBagOutline />
    //         </div>
    //       </div>

    //       <div className="bg-olive-300 border-b border-gray-200 rounded-bl-lg rounded-br-lg lg:hidden">
    //         <ul className="flex flex-row items-center gap-6 px-5 py-2 overflow-x-auto whitespace-nowrap scrollbar-hide sm:justify-center">
    //           <li className="text-[13px] font-semibold tracking-[0.12em] cursor-pointer">
    //             MEN'S
    //           </li>

    //           <li className="text-[13px] font-semibold tracking-[0.12em] text-black cursor-pointer uppercase">
    //             WOMEN'S
    //           </li>

    //           <li className="text-[13px] font-semibold tracking-[0.12em] text-black cursor-pointer uppercase">
    //             NEW ARRIVALS
    //           </li>

    //           <li className="text-[13px] font-semibold tracking-[0.12em] text-black cursor-pointer uppercase">
    //             BESTSELLERS
    //           </li>
    //         </ul>
    //       </div>
    //     </nav>
    //     </div>
    //   </header>
    // </div>

    <div>
      <div className="fixed top-0 left-0 w-full bg-black text-white text-[11px] py-2 text-center z-50 tracking-wide">
        Free Shipping on Orders over $75. Easy Returns.
      </div>
      {/* 1st part */}
      <header className="relative mt-10 mx-3 h-[60vh] md:h-[81vh] overflow-hidden rounded-3xl border border-gray-200">
        <div className="absolute inset-0 z-0">
          <img
            src="birds1.jpg"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        <div className="absolute top-3 left-0 w-full px-3 z-10">
          <nav>
            <div className="flex flex-row justify-between rounded-t-xl lg:rounded-xl bg-white/90 backdrop-blur-md border border-gray-300 items-center px-3 py-1 lg:py-3 shadow-sm">
              <button className="flex flex-col gap-1 lg:hidden">
                <span className="w-3 border border-black-3"></span>
                <span className="w-3 border border-black-3"></span>
                <span className="w-1.5 border border-black-3"></span>
              </button>

              <img src="Allbirds_logo.png" alt="logo" className="h-6 w-auto" />

              <div className="hidden lg:block">
                <ul className="flex flex-row gap-8 items-center">
                  <li className="text-[13px] font-semibold tracking-widest">
                    MEN
                  </li>
                  <li className="text-[13px] font-semibold tracking-widest">
                    WOMEN
                  </li>
                  <li className="text-[13px] font-semibold tracking-widest">
                    SALE
                  </li>
                </ul>
              </div>

              <div className="flex flex-row justify-center items-center gap-4 lg:text-[20px]">
                <a
                  href="#"
                  className="hidden lg:block text-[14px]  font-medium tracking-wide"
                >
                  About
                </a>
                <a
                  href="#"
                  className="hidden lg:block text-[14px] font-medium tracking-wide"
                >
                  ReRun
                </a>
                <GoSearch />
                <FiUser className="hidden lg:block" />
                <TfiHelpAlt className="hidden lg:block" />
                <IoBagOutline />
              </div>
            </div>

            <div className="bg-olive-300 border-b border-gray-200 rounded-bl-lg rounded-br-lg lg:hidden">
              <ul className="flex flex-row items-center gap-6 px-5 py-2 overflow-x-auto whitespace-nowrap scrollbar-hide sm:justify-center">
                <li className="text-[13px] font-semibold tracking-[0.12em] cursor-pointer">
                  MEN'S
                </li>

                <li className="text-[13px] font-semibold tracking-[0.12em] text-black cursor-pointer ">
                  WOMEN'S
                </li>

                <li className="text-[13px] font-semibold tracking-[0.12em] text-black cursor-pointer ">
                  NEW ARRIVALS
                </li>

                <li className="text-[13px] font-semibold tracking-[0.12em] text-black cursor-pointer ">
                  BESTSELLERS
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="absolute bottom-15 left-8 text-white md:left-auto md:right-20 md:bottom-20  ">
          <p className="hidden md:block items-end  mb-5 text-xs ml-20 tracking-widest">
            INTRODUCING VARSITY AIRY
          </p>
          <h1 className="text-2xl  tracking-widest ">Breathable By Nature</h1>

          <div className="flex flex-row gap-2 mt-5">
            <button className="bg-white text-black rounded-full px-5 py-2 text-xs font-semibold tracking-wider">
              SHOP MEN
            </button>
            <button className="bg-white text-black rounded-full px-5 py-2 text-xs font-semibold tracking-wider">
              SHOP WOMEN
            </button>
          </div>
        </div>
      </header>

      {/* 2nd part */}

      <div className="flex flex-row my-5 mx-3 gap-3 overflow-x-auto scrollbar-hide">
        <div className="group relative  overflow-hidden rounded-[2rem] transition-all duration-500 ease-in-out hover:rounded-[10rem] min-w-[70%] md:min-w-[50%] h-70 md:h-100 lg:min-w-[24%] lg:h-100">
          <img
            src="shoe1.jpg"
            alt="shoe"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <button className="w-40 mt-18 border border-white text-white  px-8 py-2 rounded-full text-xs font-bold tracking-normal ">
              NEW ARRIVALS
            </button>

            {/* 2nd Button (Fakt Hover par dekhase) */}
            <button className="w-40 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white text-white bg-transparent px-8 py-2 rounded-full text-xs font-bold tracking-normal hover:bg-white hover:text-black">
              SHOP MEN
            </button>

            <button className="w-40 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white text-white bg-transparent px-8 py-2 rounded-full text-xs font-bold tracking-normal hover:bg-white hover:text-black">
              SHOP WOMEN
            </button>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-[2rem] transition-all duration-500 ease-in-out hover:rounded-[10rem] min-w-[70%] md:min-w-[50%] h-70 md:h-100 lg:min-w-[24%] lg:h-100">
          <img
            src="shoe2.jpg"
            alt="shoe"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <button className="w-40 mt-10 border border-white text-white  px-8 py-2 rounded-full text-xs font-bold tracking-normal ">
              MENS
            </button>

            {/* 2nd Button (Fakt Hover par dekhase) */}
            <button className="w-40 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white text-white bg-transparent px-8 py-2 rounded-full text-xs font-bold tracking-normal hover:bg-white hover:text-black">
              SHOP MEN
            </button>
          </div>
        </div>

        <div className="group relative  overflow-hidden rounded-[2rem] transition-all duration-500 ease-in-out hover:rounded-[10rem] min-w-[70%] md:min-w-[50%] h-70 md:h-100 lg:min-w-[24%] lg:h-100">
          <img
            src="shoe3.jpg"
            alt="shoe"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <button className="w-40 mt-10 border border-white text-white  px-8 py-2 rounded-full text-xs font-bold tracking-normal ">
              WOMENS
            </button>

            <button className="w-40 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white text-white bg-transparent px-8 py-2 rounded-full text-xs font-bold tracking-normal hover:bg-white hover:text-black">
              SHOP WOMEN
            </button>
          </div>
        </div>

        <div className="group relative  overflow-hidden rounded-[2rem] transition-all duration-500 ease-in-out hover:rounded-[10rem] min-w-[70%] md:min-w-[50%] h-70 md:h-100 lg:min-w-[24%] lg:h-100">
          <img
            src="shoe4.jpg"
            alt="shoe"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <button className="w-40 mt-18 border border-white text-white  px-8 py-2 rounded-full text-xs font-bold tracking-normal ">
              BEST SELLERS
            </button>

            {/* 2nd Button (Fakt Hover par dekhase) */}
            <button className="w-40 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white text-white bg-transparent px-8 py-2 rounded-full text-xs font-bold tracking-normal hover:bg-white hover:text-black">
              SHOP MEN
            </button>

            <button className="w-40 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white text-white bg-transparent px-8 py-2 rounded-full text-xs font-bold tracking-normal hover:bg-white hover:text-black">
              SHOP WOMEN
            </button>
          </div>
        </div>
      </div>

      {/* 3rd part */}

      <div className="mt-20">
        <h1 className="flex justify-center text-sm tracking-wider underline lg:text-xl">
          NEW ARRIVALS
        </h1>

        <div className="flex flex-row overflow-x-auto">
          <img src="tail1.png" alt="allbirds" className="lg:w-auto lg:h-150" />
          <img src="tail2.png" alt="allbirds" className="lg:w-auto lg:h-150" />
          <img src="tail3.png" alt="allbirds" className="lg:w-auto lg:h-150" />
          <img src="tail4.png" alt="allbirds" className="lg:w-auto lg:h-150" />
          <img src="tail5.png" alt="allbirds" className="lg:w-auto lg:h-150" />
          <img src="tail6.png" alt="allbirds" className="lg:w-auto lg:h-150" />
          <img src="tail7.png" alt="allbirds" className="lg:w-auto lg:h-150" />
        </div>

        <div className="flex flex-col justify-center items-center">
          <h1 className="lg:text-5xl text-olive-700 font-serif">
            Dasher NZ Relay
          </h1>
          <p className="lg:text-sm mt-5">
            Natural Black (Blizzard Sole) - $135
          </p>
          <div className="flex flex-row gap-5 mt-5">
            <button className=" border border-olive-700 px-8 py-2 rounded-full text-xs tracking-widest font-semibold">
              SHOP MEN
            </button>
            <button className=" border border-olive-700 px-8 py-2 rounded-full text-xs tracking-widest font-semibold">
              SHOP WOMEN
            </button>
          </div>
        </div>
      </div>

      {/* 4th part */}

      <div className="mt-20 px-4 md:px-3">
        <h1 className="text-4xl lg:text-5xl text-olive-700 text-center mb-12 font-serif">
          Your Easy, Breezy MVP
        </h1>

        <div className="flex flex-col md:flex-row gap-3 justify-center">
          {/* First Item */}
          <div className="flex flex-col items-center text-center flex-1">
            <img
              src="birdsgrid1.jpg"
              alt="birds"
              className="w-full h-auto rounded-2xl object-cover mb-6"
            />
            <h4 className="text-[14px] font-olive-600 tracking-[0.2em] mb-3 uppercase lg:text-[16px]">
              NATURALLY EASY
            </h4>
            <p className="text-[13px] leading-relaxed text-gray-600 max-w-sm tracking-wider font-medium">
              Classic sport style, reimagined to feel lighter, cooler, and
              wildly comfortable. A total breeze from the first step.
            </p>
          </div>

          {/* Second Item */}
          <div className="flex flex-col items-center text-center flex-1">
            <img
              src="birdsgrid2.jpg"
              alt="birds"
              className="w-full h-auto rounded-2xl object-cover mb-6"
            />
            <h4 className="text-[14px] font-olive-600 tracking-[0.2em] mb-3 uppercase lg:text-[16px]">
              LIGHT ON YOUR FEET
            </h4>
            <p className="text-[13px] leading-relaxed text-gray-600 max-w-sm tracking-wider font-medium">
              Breathable tree-fiber uppers keep things cool and easy—because
              your new everyday MVP is made to move.
            </p>
          </div>
        </div>
      </div>

      {/* 5th part */}

      {/* <div className="mt-15 px-2">
        <h1 className="flex justify-start underline decoration-2 underline-offset-5 tracking-wider text-md">EXPLORE MORE</h1>

        <div className="flex flex-row overflow-x-auto mt-5 gap-2">
          <div className="flex flex-col bg-white px-3 py-5 gap-1 rounded-2xl">
            <button className="bg-olive-200 rounded-full text-xs font-semibold py-2 w-25 tracking-wider">BESTSELLER</button>
            <img src="all1.png" alt="all" className="h-50 w-60 "/>
            <h2 className="uppercase text-sm font-semibold">Women's Tree Breezer</h2>
            <p className="text-sm">Jet Black</p>
            <p className="text-sm font-semibold">$105k</p>
            <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
          </div>
          <div className="flex flex-col bg-white px-3 py-5 gap-1 rounded-2xl">
            <button className="bg-olive-200 rounded-full text-xs font-semibold py-2 w-25 tracking-wider">BESTSELLER</button>
            <img src="all2.png" alt="all" className="h-50 w-60 "/>
            <h2 className="uppercase text-sm font-semibold">Women's Tree Breezer</h2>
            <p className="text-sm">Jet Black</p>
            <p className="text-sm font-semibold">$105k</p>
            <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
          </div>
          <div className="flex flex-col bg-white px-3 py-5 gap-1 rounded-2xl">
            <button className="bg-olive-200 rounded-full text-xs font-semibold py-2 w-25 tracking-wider">BESTSELLER</button>
            <img src="all3.png" alt="all" className="h-50 w-60 "/>
            <h2 className="uppercase text-sm font-semibold">Women's Tree Breezer</h2>
            <p className="text-sm">Jet Black</p>
            <p className="text-sm font-semibold">$105k</p>
            <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
          </div>
         
          <div className="flex flex-col bg-white px-3 py-5 gap-1 rounded-2xl">
            <button className="bg-olive-200 rounded-full text-xs font-semibold py-2 w-25 tracking-wider">BESTSELLER</button>
            <img src="all5.png" alt="all" className="h-50 w-60 "/>
            <h2 className="uppercase text-sm font-semibold">Women's Tree Breezer</h2>
            <p className="text-sm">Jet Black</p>
            <p className="text-sm font-semibold">$105k</p>
            <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
          </div>
          <div className="flex flex-col bg-white px-3 py-5 gap-1 rounded-2xl">
            <button className="bg-olive-200 rounded-full text-xs font-semibold py-2 w-25 tracking-wider">BESTSELLER</button>
            <img src="all6.png" alt="all" className="h-50 w-60 "/>
            <h2 className="uppercase text-sm font-semibold">Women's Tree Breezer</h2>
            <p className="text-sm">Jet Black</p>
            <p className="text-sm font-semibold">$105k</p>
            <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
          </div>
          <div className="flex flex-col bg-white px-3 py-5 gap-1 rounded-2xl">
            <button className="bg-olive-200 rounded-full text-xs font-semibold py-2 w-25 tracking-wider">BESTSELLER</button>
            <img src="all7.png" alt="all" className="h-50 w-60 "/>
            <h2 className="uppercase text-sm font-semibold">Women's Tree Breezer</h2>
            <p className="text-sm">Jet Black</p>
            <p className="text-sm font-semibold">$105k</p>
            <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
          </div>
        </div>
      </div> */}

     


<div className="mt-15 px-2">
  <div className="flex justify-between">
        <h1 className="flex justify-start underline decoration-2 underline-offset-5 tracking-wider text-md">EXPLORE MORE</h1>

        <div className="text-5xl text-gray-500 hidden md:block">
          <button onClick={() => scroll('left')} className="hover:text-black transition"><CiCircleChevLeft/></button>
          <button onClick={() => scroll('right')} className="hover:text-black transition"><CiCircleChevRight/></button>
        </div>
  </div>
  
  

  <div ref={sliderRef} className="flex flex-row overflow-x-auto mt-5 gap-4 no-scrollbar pb-5">
    
    {/* Card 1 */}
    <div className="flex flex-col flex-none bg-white px-3 py-5 gap-1 rounded-2xl w-[75vw] md:w-[40vw] lg:w-[27vw]">
      <button className="bg-olive-200 rounded-full text-[10px] font-bold py-2 w-25 tracking-wider uppercase">BESTSELLER</button>
      <img src="all1.png" alt="all" className="h-50 lg:h-70 w-full object-contain"/>
      <h2 className="uppercase text-sm font-semibold mt-2">Women's Tree Breezer</h2>
      <p className="text-sm text-gray-600">Jet Black</p>
      <p className="text-sm font-semibold mt-auto">$105k</p>
      <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
    </div>

    {/* Card 2 */}
    <div className="flex flex-col flex-none bg-white px-3 py-5 gap-1 rounded-2xl w-[75vw] md:w-[40vw] lg:w-[27vw]">
      <button className="bg-olive-200 rounded-full text-[10px] font-bold py-2 w-25 tracking-wider uppercase">BESTSELLER</button>
      <img src="all2.png" alt="all" className="h-50 lg:h-70 w-full object-contain"/>
      <h2 className="uppercase text-sm font-semibold mt-2">Women's Tree Breezer</h2>
      <p className="text-sm text-gray-600">Jet Black</p>
      <p className="text-sm font-semibold mt-auto">$105k</p>
      <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
    </div>

    {/* Card 3 */}
    <div className="flex flex-col flex-none bg-white px-3 py-5 gap-1 rounded-2xl w-[75vw] md:w-[40vw] lg:w-[27vw]">
      <button className="bg-olive-200 rounded-full text-[10px] font-bold py-2 w-25 tracking-wider uppercase">BESTSELLER</button>
      <img src="all3.png" alt="all" className="h-50 lg:h-70 w-full object-contain"/>
      <h2 className="uppercase text-sm font-semibold mt-2">Women's Tree Breezer</h2>
      <p className="text-sm text-gray-600">Jet Black</p>
      <p className="text-sm font-semibold mt-auto">$105k</p>
      <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
    </div>

    {/* Card 4 */}
    <div className="flex flex-col flex-none bg-white px-3 py-5 gap-1 rounded-2xl w-[75vw] md:w-[40vw] lg:w-[27vw]">
      <button className="bg-olive-200 rounded-full text-[10px] font-bold py-2 w-25 tracking-wider uppercase">BESTSELLER</button>
      <img src="all5.png" alt="all" className="h-50 lg:h-70 w-full object-contain"/>
      <h2 className="uppercase text-sm font-semibold mt-2">Women's Tree Breezer</h2>
      <p className="text-sm text-gray-600">Jet Black</p>
      <p className="text-sm font-semibold mt-auto">$105k</p>
      <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
    </div>

    {/* Card 5 */}
    <div className="flex flex-col flex-none bg-white px-3 py-5 gap-1 rounded-2xl w-[75vw] md:w-[40vw] lg:w-[27vw]">
      <button className="bg-olive-200 rounded-full text-[10px] font-bold py-2 w-25 tracking-wider uppercase">BESTSELLER</button>
      <img src="all6.png" alt="all" className="h-50 lg:h-70 w-full object-contain"/>
      <h2 className="uppercase text-sm font-semibold mt-2">Women's Tree Breezer</h2>
      <p className="text-sm text-gray-600">Jet Black</p>
      <p className="text-sm font-semibold mt-auto">$105k</p>
      <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
    </div>

    {/* Card 6 */}
    <div className="flex flex-col flex-none bg-white px-3 py-5 gap-1 rounded-2xl w-[75vw] md:w-[40vw] lg:w-[27vw]">
      <button className="bg-olive-200 rounded-full text-[10px] font-bold py-2 w-25 tracking-wider uppercase">BESTSELLER</button>
      <img src="all7.png" alt="all" className="h-50 lg:h-70 w-full object-contain"/>
      <h2 className="uppercase text-sm font-semibold mt-2">Women's Tree Breezer</h2>
      <p className="text-sm text-gray-600">Jet Black</p>
      <p className="text-sm font-semibold mt-auto">$105k</p>
      <span className="w-4 h-4 rounded-full bg-[#231f20] border border-black ring-1 ring-offset-2 ring-black cursor-pointer mt-2"></span>
    </div>

  </div>
</div>



      {/* 6th part */}

      <div className="flex flex-col md:flex-row gap-5 mt-10 mb-10">
        {/* --- CARD 1 --- */}
        <div className="relative group overflow-hidden rounded-2xl w-full h-[500px] md:h-[650px] cursor-pointer">
          {/* Inner Zoom Image */}
          <img
            src="line1.jpg"
            alt="Dasher NZ"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Overlay Container */}
          <div className="absolute inset-0 flex flex-col items-center ">
            <div className="flex-1"></div> {/* Top Spacer */}
            {/* Middle Text */}
            <div className="flex-1 flex items-center justify-center text-center">
              <h3 className="text-white text-3xl md:text-[42px] font-serif drop-shadow-2xl leading-tight">
                Dasher NZ
              </h3>
            </div>
            
            <div className="flex-1 flex flex-col justify-end w-full">
              <div className="flex gap-3 w-full p-5">
                <button className="flex-1 bg-transparent text-white hover:bg-white hover:text-black py-1 px-8 border border-white rounded-full text-[14px] uppercase transition shadow-lg ">
                  SHOP MEN
                </button>
                <button className="flex-1 bg-transparent text-white hover:bg-white hover:text-black px-10 border border-white  rounded-full text-[14px] uppercase transition shadow-lg">
                  SHOP WOMEN
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- CARD 2 --- */}
        <div className="relative group overflow-hidden rounded-2xl w-full h-[500px] md:h-[650px] cursor-pointer">
          <img
            src="line2.jpg"
            alt="Varsity"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 flex flex-col items-center">
            <div className="flex-1"></div>
            <div className="flex-1 flex items-center justify-center text-center">
              <h3 className="text-white text-3xl md:text-[42px] font-serif drop-shadow-2xl leading-tight">
                Varsity Collection
              </h3>
            </div>
            <div className="flex-1 flex flex-col justify-end w-full">
              <div className="flex gap-3 w-full p-5">
                <button className="flex-1 bg-transparent text-white hover:bg-white hover:text-black py-1 px-8 border border-white  rounded-full text-[14px] uppercase transition shadow-lg">
                  SHOP MEN
                </button>
                <button className="flex-1 bg-transparent text-white hover:bg-white hover:text-black py-1 px-8 border border-white  rounded-full text-[14px] uppercase transition shadow-lg">
                  SHOP WOMEN
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- CARD 3 --- */}
        <div className="relative group overflow-hidden rounded-2xl w-full h-[500px] md:h-[650px] cursor-pointer">
          <img
            src="line3.jpg"
            alt="Terralux"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 flex flex-col items-center ">
            <div className="flex-1"></div>
            <div className="flex-1 flex items-center justify-center text-center">
              <h3 className="text-white text-3xl md:text-[42px] font-serif drop-shadow-2xl leading-tight">
                Terralux™ Collection
              </h3>
            </div>
            <div className="flex-1 flex flex-col justify-end w-full">
              <div className="flex gap-3 w-full p-5">
                <button className="flex-1 bg-transparent text-white hover:bg-white hover:text-black py-1 px-8 border border-white  rounded-full text-[14px] uppercase transition shadow-lg">
                  SHOP MEN
                </button>
                <button className="flex-1 bg-transparent text-white hover:bg-white hover:text-black py-1 px-8 border border-white  rounded-full text-[14px] uppercase transition shadow-lg">
                  SHOP WOMEN
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7th PART */}

      <div className="flex flex-col md:flex-row gap-3 justify-center mx-5">
        <div className=" w-full bg-white border border-gray-100 rounded-2xl p-8 md:p-12 shadow-sm transition-all hover:shadow-md">
          {/* Title Section: Allbirds Bold Style */}
          <h2 className="text-[12px] md:text-[14px]  tracking-wide text-gray-900 uppercase mb-4 md:mb-8 leading-tight">
            WEAR ALL DAY COMFORT
          </h2>

          {/* Content Section: Professional Typography */}
          <p className="text-[12px] md:text-[14px] leading-[1.8]  text-black font-semibold tracking-tight">
            Lightweight, bouncy, and wildly comfortable, Allbirds shoes make any
            outing feel effortless. Slip in, lace up, or slide them on and enjoy
            the comfy support.
          </p>
        </div>

        <div className=" w-full bg-white border border-gray-100 rounded-2xl p-8 md:p-12 shadow-sm transition-all hover:shadow-md">
          {/* Title Section: Allbirds Bold Style */}
          <h2 className="text-[12px] md:text-[14px]  tracking-wide text-gray-900 uppercase mb-4 md:mb-8 leading-tight">
            Sustainability In Every Step
          </h2>

          {/* Content Section: Professional Typography */}
          <p className="text-[12px] md:text-[14px] leading-[1.8]  text-black font-semibold tracking-tight">
            From materials to transport, we’re working to reduce our carbon
            footprint to near zero. Holding ourselves accountable and striving
            for climate goals isn’t a 30-year goal—it’s now.
          </p>
        </div>

        <div className=" w-full bg-white border border-gray-100 rounded-2xl p-8 md:p-12 shadow-sm transition-all hover:shadow-md">
          {/* Title Section: Allbirds Bold Style */}
          <h2 className="text-[12px] md:text-[14px]  tracking-wide text-gray-900 uppercase mb-4 md:mb-8 leading-tight">
            Materials From The Earth
          </h2>

          {/* Content Section: Professional Typography */}
          <p className="text-[12px] md:text-[14px] leading-[1.8]  text-black font-semibold tracking-tight">
            We replace petroleum-based synthetics with natural alternatives
            wherever we can. Like using wool, tree fiber, and sugarcane. They’re
            soft, breathable, and better for the planet—win, win, win.
          </p>
        </div>
      </div>

      {/* footer */}

      <footer className="bg-[#212121] text-white pt-16 pb-8 px-6 md:px-12  font-sans mt-5">
        <div className="max-w-[1400px] mx-auto">
          {/* --- SECTION 1: NEWSLETTER & MAIN LINKS --- */}
          <div className="flex flex-col lg:flex-row lg:gap-60 mb-16 lg:justify-between">
            <div className="lg:w-[350px] ">
              <h3 className="text-[13px] flex justify-center lg:justify-start tracking-widest mb-6 uppercase">
                Subscribe to our emails
              </h3>
              <div className="relative flex items-center justify-between bg-white rounded-full px-5  ">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-transparent w-full text-black text-[15px] outline-none placeholder:text-gray-500 font-noraml"
                />
                <button className="text-black text-[12px]  font-bold uppercase  hover:opacity-60 py-3 px-2 w-30 transition">
                  Sign Up
                </button>
              </div>
            </div>

            {/* Links Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
              {/* Help Column */}
              <div className="border-b border-yellow-50 md:border-none md:pb-0">
                <h3 className="text-[13px]  mb-4 md:mb-8 uppercase">Help</h3>
                <ul className="space-y-3 text-[13px] font-medium text-gray-300 hidden md:block">
                  <li className="hover:text-white cursor-pointer transition">
                    Live Chat
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    help@allbirds.com
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Returns/Exchanges
                  </li>
                </ul>
              </div>

              {/* Shop Column */}
              <div className="border-b border-yellow-50 md:border-none md:pb-0">
                <h3 className="text-[13px]  mb-4 md:mb-8 uppercase">Shop</h3>
                <ul className="space-y-3 text-[13px] font-medium text-gray-300 hidden md:block">
                  <li className="hover:text-white cursor-pointer transition">
                    Men's Shoes
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Women's Shoes
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Socks
                  </li>
                </ul>
              </div>

              {/* Company Column */}
              <div className="border-b border-yellow-50 md:border-none md:pb-0">
                <h3 className="text-[13px] mb-4 md:mb-8 uppercase">Company</h3>
                <ul className="space-y-3 text-[13px] font-medium text-gray-300 hidden md:block">
                  <li className="hover:text-white cursor-pointer transition">
                    Our Story
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Sustainability
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Investors
                  </li>
                </ul>
              </div>

              {/* Desktop Only Extra Column */}
              <div className="hidden lg:block">
                <ul className="space-y-3 pt-12 text-[13px] font-medium text-gray-300 ">
                  <li className="hover:text-white cursor-pointer transition">
                    Press
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Careers
                  </li>
                  <li className="hover:text-white cursor-pointer transition">
                    Our Blog
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* --- SECTION 2: SOCIAL & REGION (Without Icons to prevent crash) --- */}
          <div className="flex flex-col lg:flex-col  items-center md:items-start lg:items-start gap-10 lg:mt-70">
            <div className="text-center lg:text-left">
              <h3 className="text-[13px]  tracking-[0.2em] mb-6 uppercase">
                Follow the Flock
              </h3>
              <div className="flex gap-4 text-3xl">
                <CiInstagram />
                <CiParking1 />
                <CiFacebook />
                <RxCross1 />
                <FaTiktok />
                <CiYoutube />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:item-start gap-8 lg:mt-10 lg:mb-5">
              <div className="hidden md:block md:pb-10 flex items-center gap-3 justify-center">
                <span className="text-[10px] font-black tracking-widest uppercase w-20 leading-tight">
                  certified
                </span>
                <div className="border-2 border-white w-10 h-10 flex items-center justify-center font-black rounded-full text-xl">
                  B
                </div>
                <span className="text-[10px] font-black tracking-widest uppercase w-20 leading-tight">
                  Corporation
                </span>
              </div>
              <div className="flex items-center gap-2  px-4 py-2  cursor-pointer  transition">
                <span className="text-sm  tracking-widest ">US</span>
                <span className="text-[10px]">▼</span>
              </div>
            </div>
          </div>

          {/* --- SECTION 3: LEGAL --- */}
          <div className="pt-10 flex flex-col items-center lg:flex-row lg:justify-between gap-8 border-t border-[#3a3a3a] bg-[#212121]  py-10">
            <div className="order-1 lg:order-2 grid grid-cols-2 md:flex md:flex-row md:flex-wrap gap-x-3 md:gap-x-8 gap-y-3 text-left items-center">
              <a
                href="#"
                className="text-[12px] text-white hover:text-gray-300 font-semibold whitespace-wrap"
              >
                © 2025 Allbirds, Inc. All Rights Reserved
              </a>
              <a
                href="#"
                className="text-[12px] text-white hover:text-gray-300 font-semibold whitespace-nowrap"
              >
                privcy policy
              </a>
              <a
                href="#"
                className="text-[12px] text-white hover:text-gray-300 font-semibold whitespace-nowrap"
              >
                Terms of service
              </a>
              <a
                href="#"
                className="text-[12px] text-white hover:text-gray-300 font-semibold whitespace-nowrap"
              >
                refund policy
              </a>
              <a
                href="#"
                className="text-[12px] text-white hover:text-gray-300 font-semibold whitespace-nowrap"
              >
                Accept or Reject All <br className="md:hidden" /> Non-Essential
                Cookies
              </a>
              <a
                href="#"
                className="text-[12px] text-white hover:text-gray-300 font-semibold whitespace-nowrap"
              >
                California Transparency Act
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
