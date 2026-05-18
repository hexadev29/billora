export class UpdateSettingsDto {
  companyName?: string;
  phoneNumber?: string;
  address?: string;
  logoFileName?: string;
  currency?: string;
  productCodePrefix?: string;
  invoiceFormat?: string;
  purchaseOrderFormat?: string;
  vatNumber?: string;
  autoBackupEnabled?: boolean;
  backupFrequency?: string;
  retentionPeriod?: string;
}
