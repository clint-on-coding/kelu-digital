"use client";

export default function HeroStats() {
  const stats = [
    {
      value: "24/7",
      label: "Live Coverage",
    },
    {
      value: "50+",
      label: "News Sources",
    },
    {
      value: "Carefully curated",
      label: "Verified Stories",
    },
    {
      value: "Global",
      label: "Coverage",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center"
        >
          <h3 className="text-3xl font-black text-orange-400">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}