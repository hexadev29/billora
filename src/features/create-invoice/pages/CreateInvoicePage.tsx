import { useNavigate } from "react-router-dom";
import CreateInvoiceBanner from "../components/CreateInvoiceBanner";
import CreateInvoiceHeader from "../components/CreateInvoiceHeader";
import CustomerPanel from "../panels/CustomerPanel";
import InvoiceDetailsPanel from "../panels/InvoiceDetailsPanel";
import LineItemsPanel from "../panels/LineItemsPanel";
import NotesPanel from "../panels/NotesPanel";
import SnapshotPanel from "../panels/SnapshotPanel";
import SummaryPanel from "../panels/SummaryPanel";
import { useCreateInvoiceForm } from "../hooks/useCreateInvoiceForm";

export default function CreateInvoicePage() {
  const navigate = useNavigate();

  const form = useCreateInvoiceForm();

  return (
    <div className="space-y-6">
      <CreateInvoiceHeader
        canSubmit={form.canSubmit}
        onBack={() => navigate(-1)}
        onSubmit={form.submit}
        isSaving={form.isSaving}
      />

      <CreateInvoiceBanner banner={form.banner} />

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <InvoiceDetailsPanel
            invoiceNo={form.invoiceNo}
            onInvoiceNoChange={form.setInvoiceNo}
            onRegenerateInvoiceNo={form.regenerateInvoiceNo}
            status={form.status}
            onStatusChange={form.setStatus}
            store={form.store}
            onStoreChange={form.setStore}
            currency={form.currency}
            onCurrencyChange={form.setCurrency}
            issueDate={form.issueDate}
            onIssueDateChange={form.setIssueDate}
            dueDate={form.dueDate}
            onDueDateChange={form.setDueDate}
            paymentTerms={form.paymentTerms}
            onPaymentTermsChange={form.setPaymentTerms}
            onBanner={(text) => form.setBanner({ type: "success", text })}
          />

          <CustomerPanel
            customerName={form.customerName}
            onCustomerNameChange={form.setCustomerName}
            customerEmail={form.customerEmail}
            onCustomerEmailChange={form.setCustomerEmail}
            customerPhone={form.customerPhone}
            onCustomerPhoneChange={form.setCustomerPhone}
            customerTRN={form.customerTRN}
            onCustomerTRNChange={form.setCustomerTRN}
            billingAddress={form.billingAddress}
            onBillingAddressChange={form.setBillingAddress}
          />

          <LineItemsPanel
            items={form.items}
            onTypeProductCodeSuffix={form.typeProductCodeSuffix}
            onAddLine={form.addLine}
            onRemoveLine={form.removeLine}
            onUpdateLine={form.updateLine}
            subtotal={form.totals.subtotal}
          />

          <NotesPanel
            notes={form.notes}
            onNotesChange={form.setNotes}
            internalNotes={form.internalNotes}
            onInternalNotesChange={form.setInternalNotes}
          />
        </div>

        <div className="space-y-6">
          <div className="sticky top-8 space-y-6">
            <SummaryPanel
              currency={form.currency}
              totals={form.totals}
              invoiceDiscountRate={form.invoiceDiscountRate}
              onInvoiceDiscountRateChange={form.setInvoiceDiscountRate}
              shippingFee={form.shippingFee}
              onShippingFeeChange={form.setShippingFee}
            />

            <SnapshotPanel
              invoiceNo={form.invoiceNo}
              customerName={form.customerName}
              store={form.store}
              issueDate={form.issueDate}
              dueDate={form.dueDate}
              canSubmit={form.canSubmit}
              onSubmit={form.submit}
              isSaving={form.isSaving}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
