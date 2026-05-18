import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import api from "@/api/axios";

type BrandingResponse = {
  companyName?: string;
  phoneNumber?: string;
  address?: string;
  vatNumber?: string;
  logoFileName?: string | null;
};

type InvoicePdfResponse = {
  invoiceNo: string;
  status: string;
  currency: string;
  issueDate: string;
  dueDate: string | null;
  paymentTerms: string | null;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string | null;
  customerTRN: string | null;
  billingAddress: string | null;
  notes: string | null;
  shippingFee: number;
  invoiceDiscountRate: number;
  subtotal: number;
  lineDiscountTotal: number;
  invoiceDiscount: number;
  taxTotal: number;
  total: number;
  lines: Array<{
    sku: string | null;
    description: string;
    quantity: number;
    unitPrice: number;
    discountRate: number;
    taxRate: number;
  }>;
};

type PurchaseOrderPdfResponse = {
  poNumber: string;
  status: string;
  supplier: string;
  createdDate: string;
  expectedDate: string | null;
  paymentTerms: string | null;
  note: string | null;
  shippingFee: number;
  vatRate: number;
  subtotal: number;
  vatTotal: number;
  total: number;
  lines: Array<{
    productCode: string;
    productName: string;
    quantity: number;
    unitCost: number;
  }>;
};

function formatMoney(value: number, currency = "AED") {
  const safe = Number.isFinite(value) ? value : 0;
  return `${currency} ${safe.toLocaleString("en-AE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getAssetUrl(path: string | null | undefined) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;

  const baseUrl = api.defaults.baseURL ?? window.location.origin;
  const origin = baseUrl.replace(/\/api\/v1\/?$/, "");
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

async function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Failed to convert logo to data URL."));
    };
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read logo file."));
    reader.readAsDataURL(blob);
  });
}

async function fetchLogoDataUrl(path: string | null | undefined) {
  const assetUrl = getAssetUrl(path);
  if (!assetUrl) return null;

  try {
    const response = await fetch(assetUrl);
    if (!response.ok) {
      return null;
    }

    const blob = await response.blob();
    return await blobToDataUrl(blob);
  } catch {
    return null;
  }
}

async function fetchBranding() {
  try {
    const response = await api.get<BrandingResponse>("/settings");
    const data = response.data;

    return {
      companyName: data.companyName?.trim() || "Billora",
      phoneNumber: data.phoneNumber?.trim() || "",
      address: data.address?.trim() || "",
      vatNumber: data.vatNumber?.trim() || "",
      logoDataUrl: await fetchLogoDataUrl(data.logoFileName),
    };
  } catch {
    return {
      companyName: "Billora",
      phoneNumber: "",
      address: "",
      vatNumber: "",
      logoDataUrl: null,
    };
  }
}

function drawBrandingBlock(doc: jsPDF, branding: Awaited<ReturnType<typeof fetchBranding>>, title: string) {
  if (branding.logoDataUrl) {
    doc.addImage(branding.logoDataUrl, "PNG", 14, 12, 24, 24);
  } else {
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(14, 12, 24, 24, 3, 3, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text(branding.companyName.slice(0, 2).toUpperCase(), 26, 27, { align: "center" });
    doc.setTextColor(33, 37, 41);
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(branding.companyName, 44, 20);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(title, 44, 27);

  const contactLines = [branding.phoneNumber, branding.address, branding.vatNumber ? `VAT: ${branding.vatNumber}` : ""]
    .filter(Boolean);
  let y = 16;
  contactLines.forEach((line) => {
    doc.text(line, 140, y, { align: "left", maxWidth: 55 });
    y += 6;
  });

  doc.setDrawColor(220, 220, 220);
  doc.line(14, 40, 196, 40);
}

function savePdf(doc: jsPDF, filename: string) {
  doc.save(filename);
}

export async function exportInvoicePdf(invoiceNo: string) {
  const [branding, response] = await Promise.all([
    fetchBranding(),
    api.get<InvoicePdfResponse>(`/invoices/${invoiceNo}`),
  ]);

  const invoice = response.data;
  const doc = new jsPDF();

  drawBrandingBlock(doc, branding, "Invoice");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Invoice #: ${invoice.invoiceNo}`, 14, 50);
  doc.text(`Status: ${invoice.status}`, 14, 57);
  doc.text(`Issue Date: ${invoice.issueDate}`, 110, 50);
  doc.text(`Due Date: ${invoice.dueDate || "-"}`, 110, 57);

  doc.text("Bill To", 14, 70);
  doc.setFont("helvetica", "normal");
  doc.text(invoice.customerName || "-", 14, 77);
  doc.text(invoice.customerEmail || "-", 14, 84);
  doc.text(invoice.customerPhone || "-", 14, 91);
  doc.text(invoice.customerTRN ? `TRN: ${invoice.customerTRN}` : "TRN: -", 14, 98);
  doc.text(invoice.billingAddress || "-", 14, 105, { maxWidth: 80 });

  doc.text(`Payment Terms: ${invoice.paymentTerms || "-"}`, 110, 77);
  doc.text(`Currency: ${invoice.currency}`, 110, 84);

  autoTable(doc, {
    startY: 116,
    head: [["Code", "Description", "Qty", "Unit Price", "Disc %", "VAT %", "Total"]],
    body: invoice.lines.map((line) => {
      const subtotal = line.quantity * line.unitPrice;
      const discount = (subtotal * line.discountRate) / 100;
      const taxable = Math.max(0, subtotal - discount);
      const total = taxable + (taxable * line.taxRate) / 100;

      return [
        line.sku || "-",
        line.description,
        String(line.quantity),
        formatMoney(line.unitPrice, invoice.currency),
        `${line.discountRate}%`,
        `${line.taxRate}%`,
        formatMoney(total, invoice.currency),
      ];
    }),
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [31, 41, 55],
    },
  });

  const finalY = (doc as jsPDF & { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? 130;

  doc.setFont("helvetica", "bold");
  doc.text("Summary", 140, finalY + 10);
  doc.setFont("helvetica", "normal");
  doc.text(`Subtotal: ${formatMoney(invoice.subtotal, invoice.currency)}`, 140, finalY + 18);
  doc.text(`Line Discounts: ${formatMoney(invoice.lineDiscountTotal, invoice.currency)}`, 140, finalY + 25);
  doc.text(`Invoice Discount: ${formatMoney(invoice.invoiceDiscount, invoice.currency)}`, 140, finalY + 32);
  doc.text(`Shipping: ${formatMoney(invoice.shippingFee, invoice.currency)}`, 140, finalY + 39);
  doc.text(`VAT Total: ${formatMoney(invoice.taxTotal, invoice.currency)}`, 140, finalY + 46);
  doc.setFont("helvetica", "bold");
  doc.text(`Total: ${formatMoney(invoice.total, invoice.currency)}`, 140, finalY + 55);

  if (invoice.notes?.trim()) {
    doc.setFont("helvetica", "bold");
    doc.text("Notes", 14, finalY + 18);
    doc.setFont("helvetica", "normal");
    doc.text(invoice.notes.trim(), 14, finalY + 26, { maxWidth: 110 });
  }

  savePdf(doc, `${invoice.invoiceNo}.pdf`);
}

export async function exportPurchaseOrderPdf(poNumber: string) {
  const [branding, response] = await Promise.all([
    fetchBranding(),
    api.get<PurchaseOrderPdfResponse>(`/purchase-orders/${poNumber}`),
  ]);

  const order = response.data;
  const doc = new jsPDF();

  drawBrandingBlock(doc, branding, "Purchase Order");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`PO #: ${order.poNumber}`, 14, 50);
  doc.text(`Status: ${order.status}`, 14, 57);
  doc.text(`Created Date: ${order.createdDate}`, 110, 50);
  doc.text(`Expected Date: ${order.expectedDate || "-"}`, 110, 57);

  doc.text("Supplier", 14, 70);
  doc.setFont("helvetica", "normal");
  doc.text(order.supplier || "-", 14, 77);
  doc.text(`Payment Terms: ${order.paymentTerms || "-"}`, 14, 84);
  if (order.note?.trim()) {
    doc.text(`Note: ${order.note.trim()}`, 14, 91, { maxWidth: 180 });
  }

  autoTable(doc, {
    startY: 104,
    head: [["Code", "Product", "Qty", "Unit Cost", "Line Total"]],
    body: order.lines.map((line) => [
      line.productCode,
      line.productName,
      String(line.quantity),
      formatMoney(line.unitCost),
      formatMoney(line.quantity * line.unitCost),
    ]),
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [31, 41, 55],
    },
  });

  const finalY = (doc as jsPDF & { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? 118;

  doc.setFont("helvetica", "bold");
  doc.text("Summary", 140, finalY + 10);
  doc.setFont("helvetica", "normal");
  doc.text(`Subtotal: ${formatMoney(order.subtotal)}`, 140, finalY + 18);
  doc.text(`VAT (${order.vatRate}%): ${formatMoney(order.vatTotal)}`, 140, finalY + 25);
  doc.text(`Shipping: ${formatMoney(order.shippingFee)}`, 140, finalY + 32);
  doc.setFont("helvetica", "bold");
  doc.text(`Total: ${formatMoney(order.total)}`, 140, finalY + 41);

  savePdf(doc, `${order.poNumber}.pdf`);
}
