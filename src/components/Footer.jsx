export default function Footer() {
  return (
   <footer className="bg-[#5C705C] text-[#F7EFE4] px-6 lg:px-8 py-16" id="contact">
  <div className="mx-auto max-w-7xl">
    {/* Top Section */}
    <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
      {/* Brand */}
      <div className="md:col-span-3">
        <h1 className="text-6xl lg:text-8xl xl:text-9xl stargazer-font tracking-wide leading-none mr-10">
          Stargazer
        </h1>
      </div>

      {/* Team */}
      <div>
        <h3 className="mb-4 text-sm uppercase tracking-[0.25em]">
          Stargazers
        </h3>

        <ul className="space-y-2 text-sm uppercase tracking-wider">
          <li>Harsh Chaudhary</li>
          <li>GodsWill Khojee</li>
        </ul>
      </div>

      {/* Problem */}
      <div>
        <h3 className="mb-4 text-sm uppercase tracking-[0.25em]">
          Problem Statement
        </h3>

        <p className="text-sm leading-7 text-[#E8D9C8]">
          Design a calming and interactive platform for mood tracking,
          wellness activities, guided support resources, and personalized
          self-care insights.
        </p>
      </div>
    </div>

    {/* Divider */}
    <div className="my-12 border-t border-[#C9A98A]/40"></div>

    {/* Bottom Section */}
    <div className="flex flex-col justify-between gap-4 text-sm md:flex-row">
      <p>© 2026 STARGAZER. All Rights Reserved.</p>

      <p>Mental Wellness Companion Dashboard</p>

      <p className="font-semibold tracking-widest">
        MED-01
      </p>
    </div>
  </div>
</footer>
  );
}