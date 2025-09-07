import { div } from "motion/react-client"
import { Cursor, CursorFollow, CursorProvider } from "../cursor";

export default function About() {
  return (
    <div >
        {/* Cursor global */}
     
        <section className="px-5 md:px-[88px] py-16 md:py-[100px] relative z-[5]">
      <h3 className="text-white font-rubik text-[24px] md:text-[40px] mb-8 md:mb-10 max-w-full md:max-w-[661px]">
        I'm Kiagus, Indonesian UI Designer, Developer, And Coffee Enthusiast.
      </h3>
      <div className="rounded-[10px] border border-[#2e2e2e] bg-[#111019] p-6 md:p-[53px] flex flex-col lg:flex-row gap-6 md:gap-[48px] items-start">
        <div className="tes">
            
             <CursorProvider>
        <Cursor>
          <svg
            className="size-6 text-blue-500"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 40 40"
          >
            <path
              fill="currentColor"
              d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
            />
          </svg>
        </Cursor>
        <CursorFollow>
          <div className="bg-blue-500 text-white px-2 py-1 rounded-lg text-sm shadow-lg">
            Hola!
          </div>
        </CursorFollow>
      </CursorProvider>
      <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/1746716e1f9bd07e5bf334e6e9de4f1de0e48015?width=800"
          alt="Profile"
          className="w-full lg:w-[400px] h-[300px] lg:h-[469px] rounded-[5px] object-cover"
        />
        </div>
        
        <div className="flex-1">
          <p className="text-white font-rubik text-[16px] md:text-[20px] mb-4 text-justify">
            My name is Kiagus Ahmad Farhan Aziz, I am commonly called Aziz/Kiagus. 
            I have expertise in design and software, currently studying at Smk Taruna Bhakti Depok.
          </p>
          <p className="text-white font-rubik text-[16px] md:text-[20px] mb-4 text-justify">
            Now I am doing school projects, usually designing web views and applying design into code.
          </p>
          <p className="text-white font-rubik text-[16px] md:text-[20px] mb-4 text-justify">
            I'm interested in web design and mobile, and also learning Flutter and React JS.
          </p>
          {/* Social Media Icons */}
          <div className="flex gap-[10px]">
            {/* kamu bisa ekstrak ini jadi komponen SocialIcon.tsx kalau mau */}
          </div>
        </div>
      </div>
    </section>
    </div>
    
  );
}
