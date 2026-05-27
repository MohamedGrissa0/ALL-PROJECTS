import Login from "@/components/Login/Login";
import Register from "@/components/Register/register";
import Image from "next/image";
import "./globals.css"
export default function Home() {
  return (
    <div className="h-full w-full">
      <div className="  bg-[#31465E] container mx-auto  ">
        <div className="grid grid-cols-12">
          <Login />
          <Register/>
        </div>

      </div>
    </div>
  );
}
