"use client";
import { useActionState } from "react";
import { saveSettings, type ActionState } from "@/features/admin/actions";
import { Card, Checkbox, Input, Textarea } from "@/features/admin/components/primitives";
import type { SiteSettings } from "@/types/index";

export function SettingsForm({ settings: s }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveSettings, { status: "idle" });
  return (
    <form action={action} className="space-y-6">
      {state.status !== "idle" && <p className={`border px-4 py-3 text-sm ${state.status === "success" ? "border-green/30 bg-green/5 text-green" : "border-bordeaux/40 bg-bordeaux/5 text-bordeaux"}`}>{state.message}</p>}
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Shipping">
          <Input label="Complimentary delivery from (QAR, blank = never)" name="freeShippingThreshold" type="number" defaultValue={s.freeShippingThreshold ?? ""} />
          <div className="mt-6 space-y-6">
            {s.shippingMethods.map((m) => (
              <fieldset key={m.id} className="border border-line p-4">
                <legend className="px-2 text-xs uppercase tracking-[0.16em] text-stone">{m.id}</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Name (EN)" name={`ship_${m.id}_name_en`} defaultValue={m.name.en} />
                  <Input label="Name (AR)" name={`ship_${m.id}_name_ar`} defaultValue={m.name.ar} className="[&_input]:font-arabic [&_input]:text-right" />
                  <Input label="Fee (QAR)" name={`ship_${m.id}_fee`} type="number" step="0.01" defaultValue={m.fee} />
                  <div className="flex items-end pb-3"><Checkbox label="Enabled" name={`ship_${m.id}_enabled`} defaultChecked={m.enabled} /></div>
                  <Input label="Delivery estimate (EN)" name={`ship_${m.id}_eta_en`} defaultValue={m.estimate.en} hint="e.g. 2–4 working days — leave as is until confirmed" />
                  <Input label="Delivery estimate (AR)" name={`ship_${m.id}_eta_ar`} defaultValue={m.estimate.ar} className="[&_input]:font-arabic [&_input]:text-right" />
                  <div className="sm:col-span-2"><Checkbox label="Remove this method" name={`ship_${m.id}_remove`} /></div>
                </div>
              </fieldset>
            ))}
            <fieldset className="border border-dashed border-line p-4">
              <legend className="px-2 text-xs uppercase tracking-[0.16em] text-stone">Add a delivery method</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Name (EN)" name="ship_new_name_en" hint="Leave empty to add nothing" />
                <Input label="Name (AR)" name="ship_new_name_ar" className="[&_input]:font-arabic [&_input]:text-right" />
                <Input label="Fee (QAR)" name="ship_new_fee" type="number" step="0.01" defaultValue={0} />
                <Input label="Estimate (EN)" name="ship_new_eta_en" />
                <Input label="Estimate (AR)" name="ship_new_eta_ar" className="[&_input]:font-arabic [&_input]:text-right" />
              </div>
            </fieldset>
          </div>
        </Card>
        <Card title="Payment">
          <p className="mb-4 text-xs text-stone">Methods marked “live” take real payment only once a provider integration exists in lib/payments and merchant credentials are set. Until then every order is created as a test order.</p>
          <div className="space-y-4">
            {s.paymentMethods.map((m) => (
              <fieldset key={m.id} className="border border-line p-4">
                <legend className="px-2 text-xs uppercase tracking-[0.16em] text-stone">{m.name.en} ({m.type})</legend>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Input label="Provider" name={`pay_${m.id}_provider`} defaultValue={m.provider} hint="e.g. tap, myfatoorah, stripe" />
                  <div className="flex items-end pb-3"><Checkbox label="Enabled at checkout" name={`pay_${m.id}_enabled`} defaultChecked={m.enabled} /></div>
                  <div className="flex items-end pb-3"><Checkbox label="Live (real payments)" name={`pay_${m.id}_live`} defaultChecked={m.live} /></div>
                </div>
              </fieldset>
            ))}
          </div>
        </Card>
        <Card title="Business information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Trade name" name="tradeName" defaultValue={s.business.tradeName} />
            <Input label="Legal name" name="legalName" defaultValue={s.business.legalName} />
            <Input label="Email" name="email" type="email" defaultValue={s.business.email} />
            <Input label="Phone" name="phone" defaultValue={s.business.phone} />
            <Input label="WhatsApp" name="whatsapp" defaultValue={s.business.whatsapp} hint="With country code, e.g. +974…" />
            <Input label="Address line" name="addressLine" defaultValue={s.business.addressLine} />
            <Input label="City" name="city" defaultValue={s.business.city} />
            <Input label="Country" name="country" defaultValue={s.business.country} />
            <Input label="CR number" name="crNumber" defaultValue={s.business.crNumber} />
            <Input label="VAT number" name="vatNumber" defaultValue={s.business.vatNumber} />
          </div>
        </Card>
        <Card title="Notifications (email)">
          <p className="mb-4 text-xs text-stone">Emails are sent through Resend with the RESEND_API_KEY set on the server. The sender address must be on a domain verified in Resend. Every attempt is listed under Audit log → Emails.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Sender name" name="fromName" defaultValue={s.notifications.fromName} />
            <Input label="Sender email" name="fromEmail" type="email" defaultValue={s.notifications.fromEmail} hint="e.g. orders@laedel.com" />
            <Input label="Reply-to email" name="replyTo" type="email" defaultValue={s.notifications.replyTo} hint="Where customer replies land; defaults to the business email" />
            <div className="sm:col-span-2 flex items-end pb-1"><Checkbox label="Email customers (order confirmation, status updates, enquiry acknowledgement, newsletter welcome)" name="customerEmails" defaultChecked={s.notifications.customerEmails} /></div>
            <Textarea label="New-order recipients (one per line)" name="orderRecipients" rows={3} defaultValue={s.notifications.orderRecipients.join("\n")} hint="The team members who should hear of every order" />
            <Textarea label="Enquiry recipients (one per line)" name="enquiryRecipients" rows={3} defaultValue={s.notifications.enquiryRecipients.join("\n")} />
          </div>
        </Card>
        <Card title="Inventory">
          <Input label="Low-stock threshold (units per size)" name="lowStockThreshold" type="number" defaultValue={s.inventory.lowStockThreshold} hint="A size at or below this count is flagged on the dashboard and in Inventory" />
          <p className="mt-3 text-xs text-stone">Customers can never order more than the stock on hand; a size at zero shows as sold out.</p>
        </Card>
        <Card title="Social, SEO and announcement">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Instagram URL" name="instagram" defaultValue={s.social.instagram} />
            <Input label="TikTok URL" name="tiktok" defaultValue={s.social.tiktok} />
            <Input label="Snapchat URL" name="snapchat" defaultValue={s.social.snapchat} />
            <Input label="Pinterest URL" name="pinterest" defaultValue={s.social.pinterest} />
            <Input label="Site URL" name="siteUrl" defaultValue={s.seo.siteUrl} className="sm:col-span-2" />
            <div className="sm:col-span-2"><Checkbox label="Allow search engine indexing (also requires NEXT_PUBLIC_ALLOW_INDEXING=true)" name="allowIndexing" defaultChecked={s.seo.allowIndexing} /></div>
            <Input label="Announcement bar (EN)" name="announcement_en" defaultValue={s.announcement.en} />
            <Input label="Announcement bar (AR)" name="announcement_ar" defaultValue={s.announcement.ar} className="[&_input]:font-arabic [&_input]:text-right" />
          </div>
        </Card>
      </div>
      <button type="submit" disabled={pending} className="btn-primary">{pending ? "Saving…" : "Save settings"}</button>
    </form>
  );
}
