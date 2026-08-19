const reservations = [
  { guest: "María García", room: "Suite 204", nights: "3 noches", total: "$720", status: "Check-in" },
  { guest: "Luis Ramírez", room: "Doble 108", nights: "2 noches", total: "$280", status: "Confirmada" },
  { guest: "Ana López", room: "Junior 305", nights: "5 noches", total: "$900", status: "Pendiente" },
  { guest: "Andrés Torres", room: "Deluxe 412", nights: "1 noche", total: "$210", status: "Finalizada" },
];

export default function ReservasPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Operación</p>
            <h3 className="text-2xl font-semibold text-slate-900">Reservas</h3>
          </div>
          <button className="rounded-2xl bg-[#1f2937] px-4 py-2 text-sm font-medium text-white">
            + Nueva reserva
          </button>
        </div>
      </section>

      <section className="overflow-hidden rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_0.8fr] gap-4 border-b border-[#f0e6d7] bg-[#faf6ef] p-4 text-sm font-medium text-slate-500">
          <span>Huésped</span>
          <span>Habitación</span>
          <span>Noches</span>
          <span>Total</span>
          <span>Estado</span>
        </div>

        {reservations.map((reservation) => (
          <div
            key={reservation.guest}
            className="grid grid-cols-[1.4fr_1fr_1fr_1fr_0.8fr] gap-4 border-b border-[#f3ebdf] p-4 text-sm text-slate-700 last:border-b-0"
          >
            <span className="font-medium text-slate-800">{reservation.guest}</span>
            <span>{reservation.room}</span>
            <span>{reservation.nights}</span>
            <span>{reservation.total}</span>
            <span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  reservation.status === "Check-in"
                    ? "bg-emerald-100 text-emerald-700"
                    : reservation.status === "Confirmada"
                      ? "bg-blue-100 text-blue-700"
                      : reservation.status === "Pendiente"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-200 text-slate-700"
                }`}
              >
                {reservation.status}
              </span>
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
