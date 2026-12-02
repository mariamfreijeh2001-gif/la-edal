import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { AdminForm } from "@/features/admin/components/AdminForm";
import { Badge, Card, Checkbox, Input, PageTitle, Table, Td, money, when } from "@/features/admin/components/primitives";
import { deleteDiscount, saveDiscount } from "@/features/admin/actions";
import type { DiscountCode } from "@/types/index";

const local = (iso: string | null) => (iso ? new Date(iso).toISOString().slice(0, 16) : "");

function DiscountFields({ d }: { d?: DiscountCode }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {d && <input type="hidden" name="id" value={d.id} />}
      <Input label="Code" name="code" defaultValue={d?.code ?? ""} required hint="Letters, digits and hyphens; customers type it at checkout" />
      <div>
        <label className="field-label" htmlFor={`type-${d?.id ?? "new"}`}>Type</label>
        <select id={`type-${d?.id ?? "new"}`} name="type" defaultValue={d?.type ?? "percent"} className="field"><option value="percent">Percentage off</option><option value="fixed">Fixed amount off (QAR)</option><option value="free_shipping">Free delivery</option></select>
      </div>
      <Input label="Value (% or QAR)" name="value" type="number" step="0.01" defaultValue={d?.value ?? 10} />
      <Input label="Minimum bag (QAR, blank = none)" name="minSubtotal" type="number" step="0.01" defaultValue={d?.minSubtotal ?? ""} />
      <Input label="Valid from" name="startsAt" type="datetime-local" defaultValue={local(d?.startsAt ?? null)} />
      <Input label="Valid until" name="endsAt" type="datetime-local" defaultValue={local(d?.endsAt ?? null)} />
      <Input label="Usage limit (blank = unlimited)" name="usageLimit" type="number" step="1" defaultValue={d?.usageLimit ?? ""} />
      <Input label="Note (internal)" name="note" defaultValue={d?.note ?? ""} />
      <div className="sm:col-span-2"><Checkbox label="Active" name="active" defaultChecked={d ? d.active : true} /></div>
    </div>
  );
}

export default async function AdminDiscounts() {
  const session = await requireAdmin("discounts.manage");
  const provider = await getProvider();
  const discounts = await provider.listDiscounts();
  const now = Date.now();
  const state = (d: DiscountCode) => !d.active ? ["inactive", "neutral"] : d.endsAt && new Date(d.endsAt).getTime() < now ? ["expired", "bordeaux"] : d.startsAt && new Date(d.startsAt).getTime() > now ? ["scheduled", "gold"] : d.usageLimit !== null && d.usedCount >= d.usageLimit ? ["used up", "bordeaux"] : ["live", "green"];
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Marketing" title="Discount codes" />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div>
          <Table head={["Code", "Discount", "Conditions", "Used", "State", ""]}>
            {discounts.map((d) => {
              const [label, tone] = state(d) as [string, "neutral" | "green" | "gold" | "bordeaux"];
              return (
                <tr key={d.id}>
                  <Td className="font-latin text-green">{d.code}{d.note && <><br /><span className="font-body text-xs text-stone">{d.note}</span></>}</Td>
                  <Td>{d.type === "percent" ? `${d.value}%` : d.type === "fixed" ? money(d.value) : "Free delivery"}</Td>
                  <Td className="text-xs text-stone">{d.minSubtotal !== null ? `from ${money(d.minSubtotal)}` : ""}{d.startsAt ? ` · from ${when(d.startsAt)}` : ""}{d.endsAt ? ` · until ${when(d.endsAt)}` : ""}</Td>
                  <Td className="font-latin">{d.usedCount}{d.usageLimit !== null ? ` / ${d.usageLimit}` : ""}</Td>
                  <Td><Badge tone={tone}>{label}</Badge></Td>
                  <Td><details><summary className="cursor-pointer text-xs text-green">Edit</summary><div className="mt-3 w-[min(90vw,640px)]"><AdminForm action={saveDiscount} submitLabel="Save code"><DiscountFields d={d} /></AdminForm><form action={deleteDiscount} className="mt-2"><input type="hidden" name="id" value={d.id} /><button className="text-xs text-bordeaux underline-offset-4 hover:underline">Delete this code</button></form></div></details></Td>
                </tr>
              );
            })}
            {discounts.length === 0 && <tr><Td colSpan={6} className="text-stone">No discount codes yet.</Td></tr>}
          </Table>
        </div>
        <Card title="New code"><AdminForm action={saveDiscount} submitLabel="Create code" resetOnSuccess><DiscountFields /></AdminForm></Card>
      </div>
    </AdminShell>
  );
}
