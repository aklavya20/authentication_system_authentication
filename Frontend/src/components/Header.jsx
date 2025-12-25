import { useContext, useState } from "react";
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import {
  Bars3Icon,
  CameraIcon,
  CpuChipIcon,
  HeartIcon,
  LifebuoyIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  ChevronDownIcon,
  PhoneIcon,
  PlayCircleIcon,
} from "@heroicons/react/20/solid";
import { Bone, Ear } from "lucide-react";
import logo from "/logo.webp";
import { useNavigate } from "react-router-dom";
import useClickTracking from "../hooks/useClickTracking";
import ThemeContext from "../utils/ThemeContext";
const VITE_API = import.meta.env.VITE_API;

const products = [
  {
    name: "Vascular Intervention",
    description:
      "Minimally invasive procedures for treating blood vessel conditions",
    href: "#",
    icon: LifebuoyIcon,
  },
  {
    name: "Cardiac Surgery",
    description: "Advanced heart surgery solutions and patient care",
    href: "#",
    icon: HeartIcon,
  },
  {
    name: "Orthopaedics",
    description: "Comprehensive care for bones, joints, and muscles",
    href: "#",
    icon: Bone,
  },
  {
    name: "Endo Surgery",
    description: "Precision endoscopic procedures with minimal recovery time",
    href: "#",
    icon: CameraIcon,
  },
  {
    name: "ENT",
    description: "Expert care for ear, nose, and throat conditions",
    href: "#",
    icon: Ear,
  },
  {
    name: "Diagnostics",
    description: "Accurate tests and imaging to support diagnosis",
    href: "#",
    icon: MagnifyingGlassIcon,
  },
  {
    name: "Surgical Robots",
    description: "Next-gen robotic systems enhancing surgical precision",
    href: "#",
    icon: CpuChipIcon,
  },
];
const callsToAction = [
  { name: "Watch demo", href: "#", icon: PlayCircleIcon },
  { name: "Contact sales", href: "#", icon: PhoneIcon },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const trackClick = useClickTracking();
  const { theme, setTheme } = useContext(ThemeContext);

  const handleLogout = async () => {
    trackClick("Logout Button");
    const url = `${VITE_API}/auth/logout`;
    const res = await fetch(url, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) {
      navigate("/home");
      return;
    } else {
      navigate("/");
    }
  };

  return (
    <header className={`${theme ? "bg-zinc-900" : "bg-white"}`}>
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <a
            href="#"
            className="-m-1.5 p-1.5"
            onClick={() => trackClick("Logo")}
          >
            <span className="sr-only">Meril</span>
            <img alt="" src={logo} className="h-8 w-auto" />
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => {
              trackClick("Mobile Menu Button");
              setMobileMenuOpen(true);
            }}
            className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 ${
              theme ? "text-gray-400" : "text-zinc-900"
            }`}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <Popover className="relative">
            <PopoverButton
              className={`flex items-center gap-x-1 text-sm/6 font-semibold ${
                theme ? "text-white" : "text-zinc-900"
              }`}
              onClick={() => trackClick("Product Dropdown")}
            >
              Product
              <ChevronDownIcon
                aria-hidden="true"
                className={`size-5 flex-none ${
                  theme ? "text-gray-400" : "text-zinc-900"
                }`}
              />
            </PopoverButton>

            <PopoverPanel
              transition
              className={`absolute left-1/2 z-40 mt-3 w-screen max-w-md -translate-x-1/2 overflow-hidden rounded-3xl ${
                theme ? "bg-zinc-900" : "bg-white"
              } shadow-lg ring-1 ${
                theme ? "ring-gray-900/5" : "ring-white"
              } transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in opacity-80`}
            >
              <div className="p-4">
                {products.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => trackClick(`Product: ${item.name}`)}
                    className={`group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 ${
                      theme ? "hover:bg-zinc-700" : "hover:bg-gray-200"
                    }`}
                  >
                    <div
                      className={`flex size-11 flex-none items-center justify-center rounded-lg ${
                        theme
                          ? "bg-zinc-900 group-hover:bg-zinc-900"
                          : "bg-gray-400 group-hover:bg-gray-400"
                      }`}
                    >
                      <item.icon
                        aria-hidden="true"
                        className="size-6 text-gray-600 group-hover:text-blue-600"
                      />
                    </div>
                    <div className="flex-auto">
                      <a
                        href={item.href}
                        className={`block font-semibold ${
                          theme ? "text-white" : "text-black"
                        }`}
                      >
                        {item.name}
                        <span className="absolute inset-0" />
                      </a>
                      <p className="mt-1 text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div
                className={`grid grid-cols-2 divide-x divide-gray-900/5 ${
                  theme ? "bg-zinc-900" : "bg-gray-100"
                }`}
              >
                {callsToAction.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold ${
                      theme
                        ? "text-white hover:bg-zinc-600"
                        : "text-zinc-900 hover:bg-gray-200"
                    }`}
                  >
                    <item.icon
                      aria-hidden="true"
                      className="size-5 flex-none text-gray-400"
                    />
                    {item.name}
                  </a>
                ))}
              </div>
            </PopoverPanel>
          </Popover>

          <a
            href="#"
            className={`text-sm/6 font-semibold ${
              theme ? "text-white" : "text-black"
            }`}
            onClick={() => trackClick("About Us")}
          >
            About Us
          </a>
          <a
            href="#"
            className={`text-sm/6 font-semibold ${
              theme ? "text-white" : "text-black"
            }`}
            onClick={() => trackClick("Marketplace")}
          >
            Marketplace
          </a>
          <a
            href="#"
            className={`text-sm/6 font-semibold ${
              theme ? "text-white" : "text-black"
            }`}
            onClick={() => trackClick("Get in Touch")}
          >
            Get in touch
          </a>
        </PopoverGroup>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <button
            onClick={handleLogout}
            className={`text-sm/6 font-semibold ${
              theme ? "text-white" : "text-black"
            } hover:underline`}
          >
            Logout
          </button>
        </div>
      </nav>
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-50" />
        <DialogPanel
          className={`fixed inset-y-0 right-0 z-50 w-full overflow-y-auto ${
            theme ? "bg-zinc-900" : "bg-white"
          } p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10`}
        >
          <div className="flex items-center justify-between">
            <a
              href="#"
              className="-m-1.5 p-1.5"
              onClick={() => trackClick("Mobile Logo")}
            >
              <span className="sr-only">Meril</span>
              <img alt="" src={logo} className="h-8 w-auto" />
            </a>
            <button
              type="button"
              onClick={() => {
                trackClick("Mobile Menu Close");
                setMobileMenuOpen(false);
              }}
              className="-m-2.5 rounded-md p-2.5 text-gray-400"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Disclosure as="div" className="-mx-3">
                  <DisclosureButton
                    onClick={() => trackClick("Mobile Product Dropdown")}
                    className={`group flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base/7 font-semibold ${
                      theme
                        ? "text-white hover:bg-zinc-900"
                        : "text-zinc-900 hover:bg-gray-100"
                    }`}
                  >
                    Product
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="size-5 flex-none group-data-open:rotate-180"
                    />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 space-y-2">
                    {[...products, ...callsToAction].map((item) => (
                      <DisclosureButton
                        key={item.name}
                        as="a"
                        href={item.href}
                        onClick={() => trackClick(`Mobile ${item.name}`)}
                        className={`block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-semibold ${
                          theme
                            ? "text-white hover:bg-zinc-900"
                            : "text-zinc-900 hover:"
                        }`}
                      >
                        {item.name}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </Disclosure>
                <a
                  href="#"
                  onClick={() => trackClick("Mobile Features")}
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                    theme
                      ? "text-white hover:bg-zinc-900"
                      : "text-zinc-900 hover:bg-gray-100"
                  }`}
                >
                  Features
                </a>
                <a
                  href="#"
                  onClick={() => trackClick("Mobile Marketplace")}
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                    theme
                      ? "text-white hover:bg-zinc-900"
                      : "text-zinc-900 hover:bg-gray-100"
                  }`}
                >
                  Marketplace
                </a>
                <a
                  href="#"
                  onClick={() => trackClick("Mobile Company")}
                  className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
                    theme
                      ? "text-white hover:bg-zinc-900"
                      : "text-zinc-900 hover:bg-gray-100"
                  }`}
                >
                  Company
                </a>
              </div>
              <div className="py-6">
                <button
                  onClick={handleLogout}
                  className={`-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold ${
                    theme
                      ? "text-white hover:bg-zinc-900"
                      : "text-zinc-900 hover:bg-gray-100"
                  }`}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
