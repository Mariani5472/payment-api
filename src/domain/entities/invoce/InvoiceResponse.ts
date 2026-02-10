import { InvoiceDescription, InvoiceDiscount, InvoiceStatus } from "./invoceUtils.js";

export type InvoiceResponse = {
  id: string;
  amount: number;
  due: string;
  taxId: string;
  name: string;
  expiration: number;
  fine: number;
  interest: number;
  discounts: InvoiceDiscount[];
  tags: string[];
  transactionIds: unknown[];
  descriptions: InvoiceDescription[];
  fee: number;
  pdf: string;
  link: string;
  nominalAccount: number;
  fineAmount: number;
  interestAmount: number;
  discountAmount: number;
  brcode: string;
  status: InvoiceStatus;
  created: string;
  updated: string;
}