"use client";
import { navData } from "@/data/navbar";
import { handleSectionScroll } from "./layout/NavBar";

interface MobileNavigationProps {
  onClose: () => void;
}
export const MobileNavigation = ({ onClose }: MobileNavigationProps) => {
  return (
    <div className="bg-slate-100/50 dark:bg-black/50 backdrop-blur-md md:hidden fixed inset-0 h-screen z-50 w-full">
      <div className="h-full flex flex-col justify-center">
        {navData.map((value) => {
          return (
            <span
              onClick={() => {
                handleSectionScroll(value.url);
                onClose();
              }}
              className="text-2xl font-mono border-b py-4 text-slate-800 border-slate-700/30 dark:text-gray-100 dark:border-gray-100/20 text-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 duration-400 ease-linear"
              key={value.id}
            >
              {value.label}
            </span>
          );
        })}
      </div>
    </div>
  );
};
