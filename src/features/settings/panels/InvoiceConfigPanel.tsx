import { DollarSign } from "lucide-react";
import SettingsCard from "../components/SettingsCard";
import SettingsInput from "../components/SettingsInput";
import InputSelect from "../components/InputSelect";
interface Option {
  label: string;
  value: string;
}

interface InvoiceConfigPanelProps {
  countries: Option[];
  currency: string;
  onCurrencyChange: (value: string) => void;
  productCodePrefix: string;
  onProductCodePrefixChange: (value: string) => void;
  invoiceFormat: string;
  onInvoiceFormatChange: (value: string) => void;
  purchaseOrderFormat: string;
  onPurchaseOrderFormatChange: (value: string) => void;
  vatNumber: string;
  onVatNumberChange: (value: string) => void;
}

export default function InvoiceConfigPanel({
  countries,
  currency,
  onCurrencyChange,
  productCodePrefix,
  onProductCodePrefixChange,
  invoiceFormat,
  onInvoiceFormatChange,
  purchaseOrderFormat,
  onPurchaseOrderFormatChange,
  vatNumber,
  onVatNumberChange,
}: InvoiceConfigPanelProps) {
  return (
    <SettingsCard
      title="Invoice Configuration"
      icon={<DollarSign size={18} className="text-blue-500" />}
    >
      <InputSelect
        options={countries}
        value={currency}
        onChange={onCurrencyChange}
        placeholder="Select currency"
      />
      <SettingsInput label="Default Product Code Prefix" value={productCodePrefix} onChange={onProductCodePrefixChange} />
      <SettingsInput label="Invoice Number Format" value={invoiceFormat} onChange={onInvoiceFormatChange} />
      <SettingsInput label="Purchase Order Format" value={purchaseOrderFormat} onChange={onPurchaseOrderFormatChange} />
      <SettingsInput label="VAT Number (TRN)" value={vatNumber} onChange={onVatNumberChange} />
    </SettingsCard>
  );
}