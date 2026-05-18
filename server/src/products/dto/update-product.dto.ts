export class UpdateProductDto {
  name?: string;
  category?: string;
  costPrice?: number;
  openingStock?: number;
  reorderLevel?: number;
  unit?: string;
  status?: 'ACTIVE' | 'INACTIVE';
}
