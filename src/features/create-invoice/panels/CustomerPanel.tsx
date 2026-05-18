import { User } from "lucide-react";
import Panel from "../components/Panel";
import { inputBase, labelBase, textareaBase } from "../components/formStyles";

type Props = {
  customerName: string;
  onCustomerNameChange: (value: string) => void;
  customerEmail: string;
  onCustomerEmailChange: (value: string) => void;
  customerPhone: string;
  onCustomerPhoneChange: (value: string) => void;
  customerTRN: string;
  onCustomerTRNChange: (value: string) => void;
  billingAddress: string;
  onBillingAddressChange: (value: string) => void;
};

export default function CustomerPanel({
  customerName,
  onCustomerNameChange,
  customerEmail,
  onCustomerEmailChange,
  customerPhone,
  onCustomerPhoneChange,
  customerTRN,
  onCustomerTRNChange,
  billingAddress,
  onBillingAddressChange,
}: Props) {
  return (
    <Panel>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <User className="text-white/70" size={18} />
        </div>
        <div>
          <div className="text-lg font-semibold text-white">Customer</div>
          <div className="text-sm text-white/50">Billing details used for the invoice header and contact information.</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className={labelBase}>Customer Name</div>
          <input
            value={customerName}
            onChange={(e) => onCustomerNameChange(e.target.value)}
            className={inputBase + (customerName.trim().length === 0 ? " border-white/10" : "")}
            placeholder="e.g., Al Futtaim Trading"
          />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>TRN / VAT Number</div>
          <input
            value={customerTRN}
            onChange={(e) => onCustomerTRNChange(e.target.value)}
            className={inputBase}
            placeholder="Optional"
          />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Email</div>
          <input
            value={customerEmail}
            onChange={(e) => onCustomerEmailChange(e.target.value)}
            className={inputBase}
            placeholder="accounts@company.com"
          />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Phone</div>
          <input
            value={customerPhone}
            onChange={(e) => onCustomerPhoneChange(e.target.value)}
            className={inputBase}
            placeholder="+971 ..."
          />
        </div>

        <div className="space-y-2 col-span-2">
          <div className={labelBase}>Billing Address</div>
          <textarea
            value={billingAddress}
            onChange={(e) => onBillingAddressChange(e.target.value)}
            className={textareaBase + " min-h-24"}
            placeholder="Company address, city, PO Box, country"
          />
        </div>
      </div>
    </Panel>
  );
}
