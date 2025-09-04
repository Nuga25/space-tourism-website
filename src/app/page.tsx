export default function Home() {
  return (
    <main className="pt-10 flex min-h-screen flex-col items-center justify-end pb-20 lg:justify-center bg-home-mobile md:bg-home-tablet lg:bg-home-desktop bg-cover bg-center">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center lg:pt-52">
        {/* Left Side: Text Content */}
        <div className="text-center lg:text-left px-6 lg:pl-32">
          <h2 className=" font-barlow-condensed text-brand-light text-xl lg:text-2xl tracking-[4.75px]">
            SO, YOU WANT TO TRAVEL TO
          </h2>
          <h1 className="ml-[-15px] font-bellefair text-[120px] lg:text-[150px] uppercase my-4">
            SPACE
          </h1>
          <p className="text-brand-light max-w-md mx-auto lg:mx-0">
            Let&apos;s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we&apos;ll give you a truly out of
            this world experience!
          </p>
        </div>

        {/* Right Side: Explore Button */}
        <div className="flex justify-center items-center">
          {/* Hover effect container */}
          <div className="relative group">
            <div className="absolute -inset-12 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <button className="relative flex items-center justify-center bg-brand-white text-brand-dark w-48 h-48 lg:w-64 lg:h-64 rounded-full font-bellefair text-3xl uppercase tracking-widest">
              <a href="/destination">EXPLORE</a>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
