'use client';

import Link from 'next/link';

const Navbar = () => {
  return (
    <nav
      className="absolute flex justify-between px-2 rounded-lg"
      style={{
        width: '1414px',
        height: '73px',
        top: '75px',
        left: '49px',
        backdropFilter: 'blur(42px)',
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.1875) 50%, rgba(255, 255, 255, 0.125) 100%)',
      }}
    >
      <div className="flex items-center gap-8 text-white font-medium text-base pl-4">
        <Link href="/">Home</Link>
        <Link href="/about">About us</Link>
        <Link href="/committees">Committees</Link>
        <Link href="/call-for-papers">Call For Papers</Link>
        <Link href="/submission">Submission</Link>
        <Link href="/registration">Registration</Link>
        <Link href="/venue">Venu</Link>
      </div>
      <div className="flex items-center pr-4">
        <Link
          href="/contact"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          Contact us
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
