import Link from "next/link";

const categories = [
  { name: "Politics", href: "/politics" },
  { name: "Sports", href: "/sports" },
  { name: "Technology", href: "/technology" },
  { name: "Business", href: "/business" },
  { name: "Entertainment", href: "/entertainment" },
  { name: "Lifestyle", href: "/lifestyle" },
];

const company = [
  { name: "About Kelu", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-3xl font-black tracking-tight text-white"
            >
              Kelu<span className="text-orange-500">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">
              Gen-Z news for a rapidly changing world. Smarter stories,
              real conversations, and the information that matters.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 text-xs font-bold text-slate-400 transition hover:border-orange-500 hover:text-orange-500"
              >
                IG
              </a>

              <a
                href="#"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 text-sm font-bold text-slate-400 transition hover:border-orange-500 hover:text-orange-500"
              >
                X
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 text-xs font-bold text-slate-400 transition hover:border-orange-500 hover:text-orange-500"
              >
                YT
              </a>

              <a
                href="mailto:hello@keludigital.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 text-xs font-bold text-slate-400 transition hover:border-orange-500 hover:text-orange-500"
              >
                @
              </a>

            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-white">
              Categories
            </h3>

            <ul className="mt-5 space-y-3">
              {categories.map((category) => (
                <li key={category.href}>
                  <Link
                    href={category.href}
                    className="text-sm text-slate-400 transition hover:text-orange-500"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-white">
              Kelu Digital
            </h3>

            <ul className="mt-5 space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition hover:text-orange-500"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-white">
              Stay in the loop
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Get the biggest stories and trending conversations delivered
              to your inbox.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-block rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Subscribe
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Kelu Digital. All rights reserved.
          </p>

          <p>
            Smarter News. Trusted Truth.
          </p>

        </div>

      </div>
    </footer>
  );
}