const stats = [
  { label: "Habitaciones", value: "42", detail: "12 disponibles" },
  { label: "Huéspedes", value: "186", detail: "+14 este mes" },
  { label: "Reservas", value: "29", detail: "8 hoy" },
  { label: "Ingresos", value: "$24.8k", detail: "+18% vs mes pasado" },
];

const upcomingReservations = [
  { guest: "María García", room: "Suite 204", date: "18 Ago", status: "Check-in" },
  { guest: "Luis Ramírez", room: "Doble 108", date: "19 Ago", status: "Confirmada" },
  { guest: "Ana López", room: "Junior 305", date: "21 Ago", status: "Pendiente" },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="rounded-[30px] bg-gradient-to-r from-[#1f2937] via-[#273448] to-[#5b4a3a] p-6 text-white shadow-[0_20px_45px_rgba(15,23,42,0.18)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber-200/80">
              Resumen del día
            </p>
            <h3 className="mt-3 text-3xl font-semibold">Bienvenido de nuevo</h3>
          </div>

          <div className="rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <p className="text-sm text-slate-200">Ocupación total</p>
            <p className="text-2xl font-semibold">88%</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[24px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <div className="mt-4 flex items-end justify-between">
              <span className="text-3xl font-semibold text-slate-900">{stat.value}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <p className="mt-3 text-sm text-slate-500">{stat.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
          <div className="mb-5 flex items-center justify-between">
            <h4 className="text-xl font-semibold text-slate-900">Próximas reservas</h4>
            <button className="text-sm font-medium text-amber-700">Ver todas</button>
          </div>

          <div className="space-y-3">
            {upcomingReservations.map((item) => (
              <div
                key={item.guest}
                className="flex items-center justify-between rounded-2xl border border-[#f0e6d7] bg-[#faf7f1] p-3"
              >
                <div>
                  <p className="font-medium text-slate-800">{item.guest}</p>
                  <p className="text-sm text-slate-500">
                    {item.room} • {item.date}
                  </p>
                </div>
                <span className="rounded-full bg-[#f2e3bf] px-2.5 py-1 text-xs font-medium text-[#8a6028]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
          <h4 className="text-xl font-semibold text-slate-900">Servicio</h4>
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl bg-[#f5efe6] p-4">
              <p className="text-sm text-slate-500">Check-ins hoy</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">06</p>
            </div>
            <div className="rounded-2xl bg-[#edf7f4] p-4">
              <p className="text-sm text-slate-500">Check-outs</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">04</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}