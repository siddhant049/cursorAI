## Billing and Invoicing

This workspace includes Prisma models for invoices and a TypeScript calculation module that supports:

- Line-level discounts and taxes (percent or flat)
- Header-level discounts and taxes
- Reverse-calculation for: given a desired total, compute the required discount

### Files

- `prisma/schema.prisma`: Database schema with `invoices`, `invoice_items`, `invoice_payments` and supporting enums.
- `src/billing/calculations.ts`: Pure functions for computing totals and reverse-calculation.

### Usage

```ts
import {
  calculateLineTotals,
  aggregateInvoice,
  reverseDiscountForLine,
  reverseHeaderDiscount,
} from "./src/billing/calculations";

const line = calculateLineTotals({
  quantity: 2,
  unitPrice: 500,
  discountType: "PERCENT",
  discountValue: 10,
  taxType: "PERCENT",
  taxValue: 18,
});

const totals = aggregateInvoice([line], {
  discountType: "FLAT",
  discountValue: 50,
  taxType: "NONE",
});

// Reverse: find discount percent to hit a desired line total
const neededLineDiscountPercent = reverseDiscountForLine(900, {
  quantity: 2,
  unitPrice: 500,
  discountType: "PERCENT",
  taxType: "PERCENT",
  taxValue: 18,
});

// Reverse header discount to hit desired grand total
const neededHeaderDiscountFlat = reverseHeaderDiscount(800, [line], {
  discountType: "FLAT",
  taxType: "NONE",
});
```

