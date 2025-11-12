import { Search, Settings } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
    return (
        <div className="w-full h-16 bg-white shadow flex items-center px-8 justify-between">
            <form className="relative flex-1 max-w-md mx-2 items-center">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </form>
            <div className="flex flex-row items-center">
                <Settings className="w-6 h-6 text-gray-600 mr-6 cursor-pointer" />
                <Image src="/path/to/image.jpg" alt="Description" className="w-8 h-8 rounded-full bg-gray-500" width={32} height={32} />
            </div>
        </div>
    );
}