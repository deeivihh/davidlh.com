"use client";

import { Fragment, useState, useEffect, useRef } from "react";
import { AnimatePresence, LazyMotion, domAnimation, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Video from "@/components/video";
import YouTubeEmbed from "@/components/youtube";
import Carousel from "@/components/carousel";
import Link from "vinext/shims/link";
import { LikeItem, MediaItem } from "@/utils/types";
import { articles, coursework, likes, products } from "@/utils/consts";

const likesByCategory = likes.reduce<Record<string, LikeItem[]>>((groups, item) => {
  const category = item.category ?? "Other";
  (groups[category] ??= []).push(item);
  return groups;
}, {});

export default function Home() {
  const [active, setActive] = useState<MediaItem | null>(null);
  const [activeProjectCategory, setActiveProjectCategory] = useState<"products" | "coursework">("products");
  const [msg, setMsg] = useState("");
  const [isContactHovered, setIsContactHovered] = useState(false);
  const timer = useRef<NodeJS.Timeout | null>(null);
  const resetMessageTimer = useRef<NodeJS.Timeout | null>(null);
  const lastAwardConfettiAt = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  const flash = (text: string) => {
    setMsg(text);
    clearTimeout(timer.current!);
    timer.current = setTimeout(() => setMsg(""), 2000);
  };

  const handleContactClick = (e: React.MouseEvent) => {
    if (e.detail > 1) {
      clearTimeout(timer.current!);
      flash("(opening your mail client...)");
      setTimeout(() => {
        window.location.href = "mailto:hello@davidlh.com";
      }, 160);
    } else {
      timer.current = setTimeout(() => {
        navigator.clipboard?.writeText("hello@davidlh.com");
        flash("(copied to clipboard!)");
      }, 160);
    }
  };

  const handleAwardConfetti = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    const now = Date.now();
    if (shouldReduceMotion || now - lastAwardConfettiAt.current < 1800) return;
    lastAwardConfettiAt.current = now;

    const rect = event.currentTarget.getBoundingClientRect();
    const origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: rect.top / window.innerHeight,
    };
    const { default: confetti } = await import("canvas-confetti");

    confetti({
      particleCount: 40,
      angle: 90,
      spread: 85,
      startVelocity: 30,
      gravity: 1.1,
      ticks: 180,
      origin,
      colors: ["#EFCB64", "#F5D76E", "#D9A923", "#FFD95A", "#FFF0B3"],
      zIndex: 10000,
      disableForReducedMotion: shouldReduceMotion ?? false,
    });
  };

  useEffect(() => () => {
    clearTimeout(timer.current!);
    clearTimeout(resetMessageTimer.current!);
  }, []);


  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (active) {
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.overflow = originalBodyOverflow;
      };
    }
  }, [active]);

  const renderMedia = (item: MediaItem, isMax = false) => {
    if (item.type === "video") {
      return <Video src={item.src} isMax={isMax} />;
    }
    if (item.type === "youtube") {
      return <YouTubeEmbed videoId={item.src} title={item.title} />;
    }
    return (
      <img
        src={item.src}
        alt="Media"
        className={
          isMax
            ? "max-w-full max-h-[85svh] lg:max-w-4xl w-auto h-auto block object-contain"
            : "h-full w-auto block object-cover"
        }
      />
    );
  };

  return (
    <LazyMotion features={domAnimation}>
      <main className="max-md:mt-[8svh] mt-[10svh] pb-10 max-w-[75ch] flex flex-col gap-14 justify-start items-start mx-auto">
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 w-full">
            <h1 className="text-5xl">David Lahoz</h1>
            <h3 className="text-xl px-0.5">is a <span className="italic font-medium">frontend developer</span> and <span className="italic font-medium">marketing student</span> working across digital products, data, AI and brand experiences.</h3>
          </div>
          <address
            className="group relative flex items-center w-fit px-0.5 select-none not-italic"
            onMouseEnter={() => {
              clearTimeout(resetMessageTimer.current!);
              setIsContactHovered(true);
            }}
            onMouseLeave={() => {
              clearTimeout(timer.current!);
              setIsContactHovered(false);
              clearTimeout(resetMessageTimer.current!);
              resetMessageTimer.current = setTimeout(() => setMsg(""), 200);
            }}
          >
            <button
              type="button"
              onClick={handleContactClick}
              className="font-semibold cursor-pointer text-left"
            >
              hello@davidlh.com
            </button>
            <span
              className={`absolute left-full top-1/2 -translate-y-1/2 text-xs transition-[opacity,margin-left,filter,pointer-events] duration-200 whitespace-nowrap select-none ${isContactHovered
                ? "ml-2 opacity-100 blur-none pointer-events-auto"
                : "sm:inline -ml-2 opacity-0 blur pointer-events-none"
                }`}
            >
              {msg || "(one click to copy — two to open in your mail client)"}
            </span>
          </address>
        </section>
        <section className="px-0.5 w-full">
          <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {[
                  { label: "Products", value: "products" as const },
                  { label: "Coursework", value: "coursework" as const },
                ].map((category, index) => (
                  <Fragment key={category.value}>
                    {index > 0 && <span aria-hidden="true" className="-mt-1 text-sm">/</span>}
                    <button
                      type="button"
                      onClick={() => setActiveProjectCategory(category.value)}
                      aria-pressed={activeProjectCategory === category.value}
                      className={`uppercase font-bold text-sm cursor-pointer transition-colors duration-150 ${
                        activeProjectCategory === category.value
                          ? ""
                          : "text-[#999999] hover:text-[#333333]"
                      }`}
                    >
                      {category.label}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            {[
              { value: "products" as const, items: products },
              { value: "coursework" as const, items: coursework },
            ].map((category) => {
              const isVisible = activeProjectCategory === category.value;

              return (
                <div
                  key={category.value}
                  className={isVisible ? "flex flex-col gap-4" : "hidden"}
                  aria-hidden={!isVisible}
                >
                  <ul className="grid gap-6 w-full">
                {category.items.map((project) => (
                  <li key={project.title} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2 w-full">
                      {project.href ? (
                        <div className="flex items-center justify-start">
                        {project.awarded && (
                          <div className="relative mr-2">
                            <a
                              href={project.awarded_url || ""}
                              target="_blank"
                              rel="noopener noreferrer"
                              onMouseEnter={handleAwardConfetti}
                              className="text-xs font-semibold bg-[#EFCB64] border border-white/20 px-1.5 py-0.5 mr-2.5"
                            >
                              Awarded
                            </a>
                            -
                          </div>
                        )}
                        <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-xl flex items-center justify-center gap-2 group cursor-pointer w-fit">{project.title}
                          <span className="opacity-0 -ml-4 group-hover:ml-0 group-hover:opacity-100 blur-lg group-hover:blur-none w-4 h-4 transition-[opacity,margin-left,filter,pointer-events] duration-150"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#333333"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title></title> <g id="Complete"> <g id="arrow-up-right"> <g> <polyline data-name="Right" fill="none" id="Right-2" points="18.7 12.4 18.7 5.3 11.6 5.3" stroke="#333333" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polyline> <line fill="none" stroke="#333333" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="5.3" x2="17.1" y1="18.7" y2="6.9"></line> </g> </g> </g> </g></svg></span>
                        </a>
                        </div>
                      ) : (
                        <span className="text-xl">{project.title}</span>
                      )}
                      <span className="text-xs">{project.description}</span>
                    </div>
                    <div className="relative w-full">
                      <Carousel
                        media={project.media}
                        setActive={setActive}
                        renderMedia={renderMedia}
                        isVisible={isVisible}
                      />
                    </div>
                  </li>
                ))}
              </ul>
                </div>
              );
            })}
          </div>
        </section>
        <section className="px-0.5 w-full flex flex-col gap-4">
          <span className="uppercase font-bold text-sm">About</span>
          <div className="flex flex-col gap-2">
            <p>
              David started building things online out of curiosity:
              websites, tools, communities and ideas that could become useful.
            </p>

            <p>
              He is currently based in Spain, studying Marketing and exploring how
              technology, design and communication can work together.
            </p>

            <a
              href="https://www.linkedin.com/in/deeivihh/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 w-fit underline underline-offset-4 group"
            >
              Connect with David on <span className="group-hover:text-[#0077B5] transition-colors duration-200">Linkedin</span> →
            </a>
          </div>
        </section>
        <section className="px-0.5 w-full flex flex-col gap-4">
          <span className="uppercase font-bold text-sm">Things he likes</span>
          <div className="flex flex-col gap-6">
            {Object.entries(likesByCategory).map(([category, items]) => (
              <div key={category} className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#666666]">
                  {category}
                </span>
                <ul className="flex flex-col gap-4">
                  {items.map((item) => {
                    const content = (
                      <>
                        <span className="font-medium group-hover:underline underline-offset-4">
                          {item.title}
                        </span>
                        <span className="text-xs text-[#666666]">
                          {item.description}
                        </span>
                      </>
                    );

                    return (
                      <li key={item.title}>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group cursor-pointer flex flex-col gap-1 w-fit text-left"
                          >
                            {content}
                          </a>
                        ) : item.media ? (
                          <button
                            type="button"
                            onClick={() => setActive(item.media!)}
                            className="group cursor-pointer flex flex-col gap-1 w-fit text-left"
                          >
                            {content}
                          </button>
                        ) : (
                          <div className="flex flex-col gap-1 w-fit text-left">
                            {content}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
        {articles.length > 0 && (
        <section className="px-0.5 w-full flex flex-col gap-4">
          <span className="uppercase font-bold text-sm">Articles</span>
          <div className="flex flex-col gap-2">
            <ul className="flex flex-col gap-4">
              {articles.map((item) => {
                const content = (
                  <>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium group-hover:underline underline-offset-4">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-xs text-[#666666]">
                      {item.description}
                    </span>
                  </>
                );

                return (
                  <li key={item.title}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="group cursor-pointer flex flex-col gap-1 w-fit text-left"
                      >
                        {content}
                      </Link>
                    ) : item.media ? (
                      <button
                        type="button"
                        onClick={() => setActive(item.media!)}
                        className="group cursor-pointer flex flex-col gap-1 w-fit text-left"
                      >
                        {content}
                      </button>
                    ) : (
                      <div className="flex flex-col gap-1 w-fit text-left">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
        )}

        <AnimatePresence>
          {active && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => setActive(null)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setActive(null);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="Close preview"
              className={`fixed inset-0 z-50 flex items-center justify-center p-4 cursor-zoom-out ${
                active.type === "youtube" ? "bg-black" : "bg-black/90 backdrop-blur-xl"
              }`}
            >
              <m.div
                initial={{
                  scale: shouldReduceMotion ? 1 : 0.93,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  transition: {
                    type: "spring",
                    duration: 0.32,
                    bounce: 0.08,
                  },
                }}
                exit={{
                  scale: shouldReduceMotion ? 1 : 0.93,
                  opacity: 0,
                  transition: {
                    duration: 0.18,
                    ease: [0.23, 1, 0.32, 1],
                  },
                }}
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                className={`relative z-10 cursor-default overflow-visible max-w-full max-h-[90svh] flex items-center justify-center ${active.type === "youtube" ? "" : "border"}`}
              >
                {renderMedia(active, true)}
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </main>
    </LazyMotion>
  );
}
