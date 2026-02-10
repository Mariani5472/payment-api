import { InvoiceDescription, InvoiceDiscount, InvoiceRule, InvoiceSplit } from "./invoceUtils.js";

interface CreateInvoiceRequest {
  amount: string;
  taxId: string;
  name: string;
  due?: string;
  fine?: number;
  interest?: number;
  expiration?: number;
  splits?: InvoiceSplit[];
  discounts?: InvoiceDiscount[];
  descriptions?: InvoiceDescription[];
  tags?: string[];
  rules?: InvoiceRule[];
};

export type { CreateInvoiceRequest }