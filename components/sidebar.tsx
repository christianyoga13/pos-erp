"use client";
import { ChevronRight } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";

export default function Sidebar() {
    const { isOpen, toggle } = useSidebar();
    return(
    <div className={`sticky top-0 h-screen shrink-0 bg-gray-600 flex flex-col justify-between overflow-hidden transition-[width] duration-300 ${isOpen ? "w-64" : "w-16"}`}>
            <div className={`flex-1 overflow-y-auto transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}>
                <h1 className="font-bold text-2xl text-white pt-8 px-4">Sidebar</h1>
                <hr className="my-2 text-gray-700 mx-4" />
                <ul className="mt-4 gap-4 flex flex-col text-white px-4">
                    <li className="hover:text-blue-500"><a href="/">Dashboard</a></li>
                    <li className="hover:text-blue-500"><a href="/products">Products</a></li>
                    <li className="hover:text-blue-500"><a href="/settings">Settings</a></li>
                    <li className="hover:text-blue-500"><a href="/logout">Logout</a></li>
                </ul>
            </div>
            <footer className="p-4">
                <button 
                    className="w-full py-3 bg-gray-700 hover:bg-gray-800 rounded-lg flex items-center justify-center transition-colors" 
                    onClick={toggle}
                    aria-label="Toggle sidebar"
                >
                    <ChevronRight className={`text-white transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
            </footer>
        </div>
    );
}