import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/habitaciones", label: "Habitaciones" },
  { href: "/huespedes", label: "Huéspedes" },
  { href: "/reservas", label: "Reservas" },
  { href: "/reservas/nueva", label: "Nueva reserva" },
];

export const metadata: Metadata = {
  title: "Hotelia | Gestión Hotelera",
  description: "Sistema de gestión para habitaciones, huéspedes y reservas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f5f3ee] text-slate-800">
        <div className="min-h-screen">
          <div className="mx-auto flex max-w-7xl gap-6 p-4 lg:p-6">
            <aside className="hidden w-72 shrink-0 rounded-[28px] border border-[#e8dcc7] bg-[#fffdf9] p-5 shadow-[0_18px_45px_rgba(15,23,42,0.08)] lg:flex lg:flex-col">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#b68b4a] to-[#8d6434] text-lg font-semibold text-white shadow-lg shadow-amber-200/50">
                  H
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Hotel
                  </p>
                  <h1 className="text-xl font-semibold text-slate-900">Hotelia</h1>
                </div>
              </div>

              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-[#f4ead9] hover:text-slate-900"
                  >
                    <span>{item.label}</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d7b98c]" />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#f7efe4] to-[#f1e4d2] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Estado del hotel
                </p>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-3xl font-semibold text-slate-900">88%</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">
                    Ocupación
                  </span>
                </div>
              </div>
            </aside>

            <div className="flex-1">
              <header className="mb-6 flex flex-col gap-4 rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9]/90 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.04)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Panel de control</p>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    Gestión hotelera
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-2xl border border-[#eadcc0] bg-[#faf5ee] px-3 py-2 text-sm text-slate-600">
                    Hoy, 18 Ago 2026
                  </div>
                  <Link
                    href="/reservas/nueva"
                    className="rounded-2xl bg-[#1f2937] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#111827]"
                  >
                    Nueva reserva
                  </Link>
                </div>
              </header>

              <main>{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
