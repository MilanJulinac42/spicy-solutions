import { total, type Order } from "@/lib/forno/order";

const din = (n: number) => n.toLocaleString("sr-Latn-RS");

/** The order as the kitchen would get it: printed on paper, line by line, while the call goes on. */
export function OrderReceipt({ order, stampTime, waiting }: { order: Order; stampTime: string; waiting: string }) {
  const empty = order.lines.length === 0 && order.status !== "callback";
  return (
    <section aria-label="Porudžbina" className="relative">
      <div className="printer-slot" aria-hidden="true" />
      <div className="paper paper-in relative mx-2.5 -mt-1.5 flex min-h-[22rem] flex-col px-4 pb-9 pt-7 text-[12.5px] leading-snug">
        <p className="text-center text-[15px] font-bold tracking-[0.12em]">PICERIJA FORNO</p>
        <p className="mt-1 text-center text-[11px] opacity-70">{stampTime}</p>
        <div className="paper-rule my-3.5" />

        {order.status === "callback" ? (
          <div className="print-line">
            <p className="font-bold">POZVATI KUPCA</p>
            <p className="mt-1.5">{order.reason}</p>
          </div>
        ) : empty ? (
          <p className="my-auto text-center text-[12px] opacity-60">{waiting}</p>
        ) : (
          <>
            <ul className="space-y-2">
              {order.lines.map((l) => (
                <li key={l.id + l.note + l.qty} className="print-line">
                  <span className="flex justify-between gap-2 font-semibold">
                    <span>{l.qty}× {l.name}</span>
                    <span className="shrink-0 tabular-nums">{din(l.price * l.qty)}</span>
                  </span>
                  {l.note && <span className="block pl-5 font-bold uppercase text-[#B5311C]">! {l.note}</span>}
                </li>
              ))}
            </ul>
            <div className="paper-rule my-3.5" />
            <p className="flex items-baseline justify-between font-bold">
              <span>UKUPNO</span>
              <span className="text-[19px] tabular-nums">{din(total(order))} din</span>
            </p>
          </>
        )}

        {(order.address || order.name || order.phone) && (
          <div className="mt-3.5 space-y-0.5">
            {order.address && <p className="print-line">{[order.address, order.addressDetails].filter(Boolean).join(", ")}</p>}
            {(order.name || order.phone) && <p className="print-line">{[order.name, order.phone].filter(Boolean).join(", ")}</p>}
          </div>
        )}

        {order.status === "confirmed" && (
          <p className="stamp mx-auto mt-5 px-3 py-1 text-center text-[13px] font-bold tracking-wider">PRIMLJENO br. {order.number}</p>
        )}
      </div>
    </section>
  );
}
