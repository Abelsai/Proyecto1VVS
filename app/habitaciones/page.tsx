const rooms = [
  { name: "Suite 204", type: "Premium", price: "$240/night", status: "Ocupada" },
  { name: "Doble 108", type: "Doble", price: "$140/night", status: "Disponible" },
  { name: "Junior 305", type: "Junior", price: "$180/night", status: "Limpieza" },
  { name: "Deluxe 412", type: "Deluxe", price: "$210/night", status: "Disponible" },
];

export default function HabitacionesPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Inventario</p>
            <h3 className="text-2xl font-semibold text-slate-900">Habitaciones</h3>
          </div>
          <button className="rounded-2xl bg-[#1f2937] px-4 py-2 text-sm font-medium text-white">
            + Nueva habitación
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {rooms.map((room) => (
          <article
            key={room.name}
            className="rounded-[24px] border border-[#ebdfcd] bg-[#fffdf9] p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-[#f2e3bf] px-2.5 py-1 text-xs font-medium text-[#8a6028]">
                {room.type}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  room.status === "Disponible"
                    ? "bg-emerald-100 text-emerald-700"
                    : room.status === "Ocupada"
                      ? "bg-rose-100 text-rose-700"
                      : "bg-amber-100 text-amber-700"
                }`}
              >
                {room.status}
              </span>
            </div>

            <h4 className="text-xl font-semibold text-slate-900">{room.name}</h4>
            <p className="mt-2 text-sm text-slate-500">Capacidad: 2 personas</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-lg font-semibold text-slate-900">{room.price}</span>
              <button className="text-sm font-medium text-amber-700">Ver detalles</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}