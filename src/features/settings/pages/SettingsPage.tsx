import { useNavigate } from "react-router-dom";
import { Save } from "lucide-react";
import SettingsHeader from "../panels/SettingsHeader";
import CompanyDetailsPanel from "../panels/CompanyDetailsPanel";
import InvoiceConfigPanel from "../panels/InvoiceConfigPanel";
import StoreManagementPanel from "../panels/StoreManagementPanel";
import BackupSettingsPanel from "../panels/BackupSettingsPanel";
import { useSettings } from "../hooks/useSettings";

export default function SettingsPage() {
  const navigate = useNavigate();
  const {
    countries,
    companyName,
    setCompanyName,
    phoneNumber,
    setPhoneNumber,
    address,
    setAddress,
    logoUrl,
    handleLogoSelect,
    removeLogo,
    isRemovingLogo,
    currency,
    setCurrency,
    productCodePrefix,
    setProductCodePrefix,
    invoiceFormat,
    setInvoiceFormat,
    purchaseOrderFormat,
    setPurchaseOrderFormat,
    vatNumber,
    setVatNumber,
    stores,
    storesLoading,
    storesError,
    addStore,
    autoBackupEnabled,
    setAutoBackupEnabled,
    backupFrequency,
    setBackupFrequency,
    retentionPeriod,
    setRetentionPeriod,
    backupFrequencyOptions,
    retentionOptions,
    saveAllChanges,
    backupNow,
    downloadBackup,
    lastBackupLabel,
    isLoading,
    isSaving,
    banner,
  } = useSettings();

  return (
    <div className="space-y-8">
      <SettingsHeader />

      {banner ? (
        <div
          className={
            "rounded-2xl px-5 py-4 border text-sm " +
            (banner.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-100"
              : "bg-red-500/10 border-red-500/20 text-red-200")
          }
        >
          {banner.text}
        </div>
      ) : null}

      {isLoading ? (
        <div className="rounded-2xl border border-white/5 bg-[#141414] px-6 py-10 text-center text-sm text-white/50">
          Loading settings...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <CompanyDetailsPanel
              companyName={companyName}
              onCompanyNameChange={setCompanyName}
              phoneNumber={phoneNumber}
              onPhoneNumberChange={setPhoneNumber}
              address={address}
              onAddressChange={setAddress}
              logoUrl={logoUrl}
              onLogoSelect={handleLogoSelect}
              onLogoRemove={removeLogo}
              isRemovingLogo={isRemovingLogo}
            />
            <InvoiceConfigPanel
              countries={countries}
              currency={currency}
              onCurrencyChange={setCurrency}
              productCodePrefix={productCodePrefix}
              onProductCodePrefixChange={setProductCodePrefix}
              invoiceFormat={invoiceFormat}
              onInvoiceFormatChange={setInvoiceFormat}
              purchaseOrderFormat={purchaseOrderFormat}
              onPurchaseOrderFormatChange={setPurchaseOrderFormat}
              vatNumber={vatNumber}
              onVatNumberChange={setVatNumber}
            />
            <StoreManagementPanel
              stores={stores}
              isLoading={storesLoading}
              error={storesError}
              onAddStore={addStore}
              onEditStore={(storeId) => navigate(`/app/settings/edit-store/${storeId}`)}
            />
            <BackupSettingsPanel
              autoBackupEnabled={autoBackupEnabled}
              onAutoBackupChange={setAutoBackupEnabled}
              backupFrequency={backupFrequency}
              onBackupFrequencyChange={setBackupFrequency}
              retentionPeriod={retentionPeriod}
              onRetentionPeriodChange={setRetentionPeriod}
              backupFrequencyOptions={backupFrequencyOptions}
              retentionOptions={retentionOptions}
              onDownloadBackup={downloadBackup}
              onBackupNow={backupNow}
              lastBackupLabel={lastBackupLabel}
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={saveAllChanges}
              disabled={isSaving}
              className={
                "bg-white/90 hover:bg-white/50 text-black transition px-6 py-3 rounded-xl font-medium flex items-center gap-2 " +
                (isSaving ? "opacity-70 cursor-not-allowed" : "")
              }
            >
              <Save size={18} />
              {isSaving ? "Saving..." : "Save All Changes"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
