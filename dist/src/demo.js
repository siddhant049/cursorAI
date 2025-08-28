import { calculateLineTotals, aggregateInvoice, reverseDiscountForLine, reverseHeaderDiscount, } from "./billing/calculations.js";
const line = calculateLineTotals({
    quantity: 3,
    unitPrice: 400,
    discountType: "PERCENT",
    discountValue: 5,
    taxType: "PERCENT",
    taxValue: 18,
});
const totals = aggregateInvoice([line], {
    discountType: "FLAT",
    discountValue: 50,
    taxType: "NONE",
});
console.log({ line, totals });
const targetLineTotal = 1000;
const neededLineDiscount = reverseDiscountForLine(targetLineTotal, {
    quantity: 3,
    unitPrice: 400,
    discountType: "PERCENT",
    taxType: "PERCENT",
    taxValue: 18,
});
console.log({ targetLineTotal, neededLineDiscount });
const neededHeaderDiscount = reverseHeaderDiscount(1000, [line], {
    discountType: "FLAT",
    taxType: "PERCENT",
    taxValue: 5,
});
console.log({ neededHeaderDiscount });
