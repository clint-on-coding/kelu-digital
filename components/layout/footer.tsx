import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 md:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-orange-500">

                <span className="text-xl font-bold text-white">
                  K
                </span>

              </div>

              <div>

                <h2 className="text-2xl font-black text-white">
                  Kelu Digital
                </h2>

                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Generation Next News
                </p>

              </div>

            </div>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Kelu Digital is an AI-powered digital newsroom delivering
              verified news, entertainment, sports, business, technology,
              and African stories for the next generation.
            </p>

          </div>

          {/* Navigation */}
          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              Navigation
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li><Link href="/">Home</Link></li>

              <li><Link href="/news">News</Link></li>

              <li><Link href="/sports">Sports</Link></li>

              <li><Link href="/technology">Technology</Link></li>

              <li><Link href="/business">Business</Link></li>

            </ul>

          </div>

          {/* Company */}
          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              Company
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li><Link href="/about">About Us</Link></li>

              <li><Link href="/contact">Contact</Link></li>

              <li><Link href="/live">Live News</Link></li>

              <li><Link href="/trending">Trending</Link></li>

            </ul>

          </div>

          {/* Social */}
          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              Follow Us
            </h3>

            <div className="flex gap-4 text-2xl">

              <FaFacebook className="cursor-pointer text-slate-400 transition hover:text-blue-500" />

              <FaInstagram className="cursor-pointer text-slate-400 transition hover:text-pink-500" />

              <FaXTwitter className="cursor-pointer text-slate-400 transition hover:text-white" />

              <FaYoutube className="cursor-pointer text-slate-400 transition hover:text-red-500" />

              <FaTiktok className="cursor-pointer text-slate-400 transition hover:text-cyan-400" />

              <FaLinkedin className="cursor-pointer text-slate-400 transition hover:text-blue-400" />

            </div>

            <p className="mt-8 text-sm text-slate-500">

              © {new Date().getFullYear()}

              <br />

              Kelu Digital.

              <br />

              All Rights Reserved.

            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}