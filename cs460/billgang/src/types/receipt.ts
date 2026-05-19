export type ReceiptItem = {
  id: string;
  name: string;
  original_text: string;
  qty: number;
  unit_price: number;
  total_price: number;
};

export type ReceiptData = {
  restaurant_name: string;
  receipt_date: string;
  items: ReceiptItem[];
  subtotal: number;
  vat: number;
  vat_rate: number;
  service_charge: number;
  service_rate: number;
  discount: number;
  total: number;
  currency: "THB";
  confidence_score: number;
};
