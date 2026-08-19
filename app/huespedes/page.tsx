const guests = [
  { name: "María García", room: "Suite 204", checkIn: "18 Ago", status: "Activa" },
  { name: "Luis Ramírez", room: "Doble 108", checkIn: "19 Ago", status: "Confirmada" },
  { name: "Ana López", room: "Junior 305", checkIn: "21 Ago", status: "Pendiente" },
  { name: "Andrés Torres", room: "Deluxe 412", checkIn: "24 Ago", status: "Activa" },
];

export default function HuespedesPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Registro</p>
            <h3 className="text-2xl font-semibold text-slate-900">Huéspedes</h3>
          </div>
          <button className="rounded-2xl bg-[#1f2937] px-4 py-2 text-sm font-medium text-white">
            + Nuevo huésped
          </button>
        </div>
      </section>

      <section className="overflow-hidden rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] gap-4 border-b border-[#f0e6d7] bg-[#faf6ef] p-4 text-sm font-medium text-slate-500">
          <span>Nombre</span>
          <span>Habitación</span>
          <span>Check-in</span>
          <span>Estado</span>
        </div>

        {guests.map((guest) => (
          <div
            key={guest.name}
            className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] gap-4 border-b border-[#f3ebdf] p-4 text-sm text-slate-700 last:border-b-0"
          >
            <span className="font-medium text-slate-800">{guest.name}</span>
            <span>{guest.room}</span>
            <span>{guest.checkIn}</span>
            <span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  guest.status === "Activa"
                    ? "bg-emerald-100 text-emerald-700"
                    : guest.status === "Confirmada"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                }`}
              >
                {guest.status}
              </span>
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
