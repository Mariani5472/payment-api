interface InvoiceSplit {
  receiverId: string;
  amount: number;
};

interface InvoiceDiscount {
  percentage: number;
  due: Date;
};

interface InvoiceDescription {
  key: string;
  value: any;
};

interface InvoiceRule {
  key: string;
  value: string[];
};

type InvoiceStatus =
  'updated' | 'created' | 'canceled' | 'paid' | 'credited' | 'canceled' | 'overdue' | 'expired' | 'reversing' | 'sending' | 'sent' | 'failed' | 'refunded' |
  'reversed' | 'voided'


export type {
  InvoiceSplit,
  InvoiceDiscount,
  InvoiceDescription,
  InvoiceRule,
  InvoiceStatus
}