import { BellDot, ChevronDown, LucideCodesandbox, Search } from "lucide-react";
import { chiedozie} from "../assets/images";

export const Navbar = () => {
  return (
    <header class="w-full mt-2">
      <nav class="flex justify-between mx-[50px]">
        <div class="w-half flex items-center gap-50">
          <LucideCodesandbox class="size-15 text-teal-700"/>
          <p class="font-bold">Sales Management</p>
        </div>

        <div class="w-[50%] flex items-center justify-between">
          <div className="flex items-center justify-center border-2 border-gray-500 rounded-md px-3 py-2 w-[300px]">
            <Search className="text-gray-500 w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Search here..."
              className="w-full outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <div class="bg-gray-300 w-10 h-10 rounded-full flex items-center justify-center">
            <BellDot />
          </div>

          <section class="flex items-center gap-5">
            <img
              src={chiedozie}
              alt="Profile-Picture"
              class="w-12 h-12 rounded-full"
            />

            <p class="font-bold">Chiedozie</p>

            <ChevronDown />
          </section>
        </div>
      </nav>
    </header>
  );
};
