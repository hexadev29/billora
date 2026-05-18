export type AuthMessageResponse = {
  success: boolean;
  message: string;
};

export type AuthTokenResponse = {
  success: true;
  message: string;
  accessToken: string;
};

export type StoreOptionDto = {
  storeId: string;
  storeName: string;
  role: string;
};

export type AuthStoreSelectionResponse = {
  success: true;
  message: string;
  stores: StoreOptionDto[];
};

export type VerifyOtpResponse =
  | AuthTokenResponse
  | AuthStoreSelectionResponse
  | AuthMessageResponse;
