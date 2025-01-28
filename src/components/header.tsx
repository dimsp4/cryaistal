"use client";

import { cn } from "@/utils/classname";
import { motion } from "framer-motion";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import { Sheet, SheetContent, SheetTrigger } from "./sheet";

const navItems = [
  {
    title: "HOME",
    href: "/",
  },
  {
    title: "CHATBOT",
    href: "/quantxt-agent",
  },
  {
    title: "ABOUT",
    href: "/about",
    links: [
      {
        title: "Foundation",
        href: "/foundation",
        icon: "/assets/components/header/item-1.png",
      },
      {
        title: "Trading Lab",
        href: "/trading-lab",
        icon: "/assets/components/header/item-2.png",
      },
      {
        title: "Ecosystem",
        href: "/ecosystem",
        icon: "/assets/components/header/item-3.png",
      },
      {
        title: "Partners",
        href: "/partners",
        icon: "/assets/components/header/item-4.png",
      },
    ],
  },

];

export default function Header({ isAbsolute }: { isAbsolute?: boolean }) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div
      className={
        "flex items-center justify-between gap-4 py-8" +
        (isAbsolute ? " absolute left-8 right-8 top-0 z-50" : "")
      }
    >
      {!isDesktop && (
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger>
              <svg
                className="cursor-pointer md:hidden"
                width="32"
                height="32"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 18.5V20.5H5V18.5H16ZM21 11.5V13.5H3V11.5H21ZM19 4.5V6.5H8V4.5H19Z"
                  fill="white"
                />
              </svg>
            </SheetTrigger>
            <SheetContent side="left" className="w-[320px]">
              <div className="mt-8 flex flex-col gap-6">
                {navItems?.map((item, index) => {
                  if (item?.links) {
                    return (
                      <div className="relative" key={index}>
                        <button
                          className="flex flex-row items-center gap-2  text-white transition-all hover:opacity-50"
                          onClick={() => setIsOpen(!isOpen)}
                        >
                          <span className="text-xl font-medium ">
                            {item?.title}
                          </span>
                          <ChevronDownIcon
                            className={cn(
                              "h-8 w-8 transform text-white transition duration-1000 ease-in-out",
                              {
                                "-rotate-180": !isOpen,
                              },
                            )}
                          />
                        </button>
                        {isOpen && (
                          <motion.div
                            className="flex flex-col"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                          >
                            <div className="mt-3">
                              <div className="ml-3 flex flex-col">
                                {item?.links?.map((link, index) => {
                                  return (
                                    <Link
                                      href={link?.href}
                                      className="flex items-center group gap-2 rounded-lg px-2 py-2 hover:bg-white/10"
                                      key={index}
                                    >
                                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10">
                                        <Image
                                          src={link?.icon}
                                          alt=""
                                          width={480}
                                          height={480}
                                          className="h-4 w-auto"
                                        />
                                      </div>
                                      <span className="text-base font-medium text-white group-hover:opacity-50">
                                        {link?.title}
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      href={item?.href}
                      key={index}
                    >
                      <span className="text-xl font-medium text-white transition-all hover:opacity-50">
                        {item?.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/" className="text-2xl font-bold text-white">
            <Image
              src="/assets/components/header/logo-web.png"
              alt=""
              width={480}
              height={480}
              className="h-8 w-auto"
              objectFit="contain"
            />
          </Link>
        </div>
      )}

      <div className="hidden items-center gap-8 md:flex">
        {navItems?.map((item, index) => {
          if (item?.links) {
            return (
              <div className="relative" key={index}>
                <button
                  className="flex items-center gap-2 text-white transition-all hover:opacity-50"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <span className="text-sm font-medium ">
                    {item?.title}
                  </span>
                  <ChevronDownIcon className="h-4 w-4 text-white" />
                </button>
                <div
                  className={cn(
                    "absolute left-0 top-12 z-20",
                    isOpen ? "block" : "hidden",
                  )}
                >
                  <div className="h-full w-[320px] rounded-lg border border-white/25 bg-gradient-to-b from-[#46151B]/80 to-[#3D0E34]/100">
                    <div className="flex flex-col p-2">
                      {item?.links?.map((link, index) => {
                        return (
                          <Link
                            href={link?.href}
                            className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-white/10"
                            key={index}
                          >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10">
                              <Image
                                src={link?.icon}
                                alt=""
                                width={480}
                                height={480}
                                className="h-4 w-auto"
                              />
                            </div>
                            <span className="text-base font-medium text-white">
                              {link?.title}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <Link
              href={item?.href}
              className="text-sm font-medium text-white transition-all hover:opacity-50"
              key={index}
            >
              {item?.title}
            </Link>
          );
        })}
      </div>
      <div className="hidden md:block">
        <Link href="/" className="text-2xl font-bold text-white">
          <Image
            src="/assets/components/header/logo-web.png"
            alt=""
            width={480}
            height={480}
            className="h-12 w-auto"
            objectFit="contain"
          />
        </Link>
      </div>
      <div className="items-center gap-4 md:gap-8  flex">
        <Link
          href={process.env.NEXT_PUBLIC_GITHUB_URL ?? ''}
        >
          <button className="hover:animate-shake">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="#FFFFFF" d="M12.001 2c-5.525 0-10 4.475-10 10a9.99 9.99 0 0 0 6.837 9.488c.5.087.688-.213.688-.476c0-.237-.013-1.024-.013-1.862c-2.512.463-3.162-.612-3.362-1.175c-.113-.288-.6-1.175-1.025-1.413c-.35-.187-.85-.65-.013-.662c.788-.013 1.35.725 1.538 1.025c.9 1.512 2.337 1.087 2.912.825c.088-.65.35-1.087.638-1.337c-2.225-.25-4.55-1.113-4.55-4.938c0-1.088.387-1.987 1.025-2.687c-.1-.25-.45-1.275.1-2.65c0 0 .837-.263 2.75 1.024a9.3 9.3 0 0 1 2.5-.337c.85 0 1.7.112 2.5.337c1.913-1.3 2.75-1.024 2.75-1.024c.55 1.375.2 2.4.1 2.65c.637.7 1.025 1.587 1.025 2.687c0 3.838-2.337 4.688-4.562 4.938c.362.312.675.912.675 1.85c0 1.337-.013 2.412-.013 2.75c0 .262.188.574.688.474A10.02 10.02 0 0 0 22 12c0-5.525-4.475-10-10-10" /></svg>
          </button>
        </Link>
        <Link
          href={process.env.NEXT_PUBLIC_GITHUB_URL ?? ''}
        >
          <button className="hover:animate-shake">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="#FFFFFF" d="m17.687 3.063l-4.996 5.711l-4.32-5.711H2.112l7.477 9.776l-7.086 8.099h3.034l5.469-6.25l4.78 6.25h6.102l-7.794-10.304l6.625-7.571zm-1.064 16.06L5.654 4.782h1.803l10.846 14.34z" /></svg>
          </button>
        </Link>
        <Link
          href={process.env.NEXT_PUBLIC_BUY_URL ?? ''}
          className="rounded-full border border-white/25 bg-white/10 px-8 py-4 font-clash-display text-sm font-normal tracking-widest text-white hover:animate-shake"
        >
          BUY $QUANTXT
        </Link>
      </div>
    </div >
  );
}
