export class UpdateStoreDto {
  name?: string;
  code?: string;
  type?: string;
  status?: string;
  currency?: string;

  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  country?: string;
  poBox?: string;
  mapsLink?: string;

  storePhone?: string;
  storeEmail?: string;
  managerName?: string;
  managerPhone?: string;

  openingTime?: string;
  closingTime?: string;
  workingDays?: string;

  vatRegistered?: boolean;
  vatNumber?: string;

  notes?: string;
}
