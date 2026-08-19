export default function NuevaReservaPage() {
  return (
    <div className="rounded-[28px] border border-[#ebdfcd] bg-[#fffdf9] p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
      <div className="mb-6">
        <p className="text-sm text-slate-500">Proceso</p>
        <h3 className="text-2xl font-semibold text-slate-900">Nueva reserva</h3>
      </div>

      <form className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-600">
          <span>Nombre del huésped</span>
          <input
            className="w-full rounded-2xl border border-[#e9dcc3] bg-[#fffdf9] px-3 py-2.5 outline-none ring-0 transition focus:border-[#c79f5d]"
            placeholder="Ej. Carlos Gómez"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-600">
          <span>Habitación</span>
          <select className="w-full rounded-2xl border border-[#e9dcc3] bg-[#fffdf9] px-3 py-2.5 outline-none focus:border-[#c79f5d]">
            <option>Suite 204</option>
            <option>Doble 108</option>
            <option>Junior 305</option>
          </select>
        </label>

        <label className="space-y-2 text-sm text-slate-600">
          <span>Fecha de entrada</span>
          <input
            type="date"
            className="w-full rounded-2xl border border-[#e9dcc3] bg-[#fffdf9] px-3 py-2.5 outline-none focus:border-[#c79f5d]"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-600">
          <span>Fecha de salida</span>
          <input
            type="date"
            className="w-full rounded-2xl border border-[#e9dcc3] bg-[#fffdf9] px-3 py-2.5 outline-none focus:border-[#c79f5d]"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-600 md:col-span-2">
          <span>Comentarios</span>
          <textarea
            rows={4}
            className="w-full rounded-2xl border border-[#e9dcc3] bg-[#fffdf9] px-3 py-2.5 outline-none focus:border-[#c79f5d]"
            placeholder="Solicitudes especiales, llegada tardía o notas del cliente"
          />
        </label>

        <div className="md:col-span-2 flex justify-end gap-3">
          <button type="button" className="rounded-2xl border border-[#decba8] px-4 py-2.5 text-sm font-medium text-slate-700">
            Cancelar
          </button>
          <button type="submit" className="rounded-2xl bg-[#1f2937] px-4 py-2.5 text-sm font-medium text-white">
            Guardar reserva
          </button>
        </div>
      </form>
    </div>
  );
}
