/**
 * Hostinger KVM VPS facts shared by the English and Hinglish VPS guides, so a price change is
 * made once and both pages stay in sync.
 *
 * 24-month prices checked on hostinger.com/in/pricing (VPS hosting tab) on 28 December 2026.
 * Referral discount: an extra 20% on the sale price for a new purchase, never on a renewal.
 * Not stated on Hostinger's VPS page on that date, so deliberately absent: any uptime SLA
 * percentage, and any India-specific data centre for VPS.
 */

export const VPS_VERIFIED = "28 December 2026";
export const VPS_VERIFIED_ISO = "2026-12-28T00:00:00.000Z";

export const VPS_REFERRAL_URL = "https://www.hostinger.com/in/vps-hosting?REFERRALCODE=mohitkoli";
export const HOSTINGER_CODE = "MOHITKOLI";

export type VpsPlan = {
    name: "KVM 1" | "KVM 2" | "KVM 4" | "KVM 8";
    sale: number;
    regular: number;
    off: number;
    renewal: number;
    vcpu: number;
    ramGb: number;
    diskGb: number;
    bandwidthTb: number;
};

export const VPS_PLANS: readonly VpsPlan[] = [
    { name: "KVM 1", sale: 599, regular: 1649, off: 64, renewal: 999, vcpu: 1, ramGb: 4, diskGb: 50, bandwidthTb: 4 },
    { name: "KVM 2", sale: 799, regular: 2099, off: 62, renewal: 1199, vcpu: 2, ramGb: 8, diskGb: 100, bandwidthTb: 8 },
    { name: "KVM 4", sale: 1099, regular: 3499, off: 69, renewal: 2399, vcpu: 4, ramGb: 16, diskGb: 200, bandwidthTb: 16 },
    { name: "KVM 8", sale: 2199, regular: 6199, off: 65, renewal: 4399, vcpu: 8, ramGb: 32, diskGb: 400, bandwidthTb: 32 },
];

export type VpsTerm = 1 | 12 | 24;

/**
 * Every billing term on the India pricing page's VPS tab, pre-GST, read on 28 December 2026.
 * `sale` is the first term, `renewal` every term after it; both per month.
 * Not confirmed: whether the referral 20% applies to the 1- and 12-month terms.
 */
const VPS_SHORT_TERMS: Record<VpsPlan["name"], Record<1 | 12, { sale: number; renewal: number }>> = {
    "KVM 1": { 1: { sale: 999, renewal: 1649 }, 12: { sale: 699, renewal: 1149 } },
    "KVM 2": { 1: { sale: 1199, renewal: 2099 }, 12: { sale: 929, renewal: 1399 } },
    "KVM 4": { 1: { sale: 1899, renewal: 3499 }, 12: { sale: 1259, renewal: 2599 } },
    "KVM 8": { 1: { sale: 3699, renewal: 6199 }, 12: { sale: 2519, renewal: 4699 } },
};

export const vpsRate = (plan: VpsPlan, term: VpsTerm) =>
    term === 24 ? { sale: plan.sale, renewal: plan.renewal } : VPS_SHORT_TERMS[plan.name][term];

/** What you are actually invoiced to keep a VPS for `months`: terms are billed whole, so it rounds up. */
export function vpsBill(plan: VpsPlan, term: VpsTerm, months: number, saleRate = vpsRate(plan, term).sale) {
    const first = term * saleRate;
    const renewalBill = term * vpsRate(plan, term).renewal;
    const renewals = Math.ceil(months / term) - 1;
    return { first, renewalBill, renewals, paidMonths: (renewals + 1) * term, total: first + renewals * renewalBill };
}

/**
 * Hostinger's microVM line ("VM 1-4"). One plan table is sold under several names:
 * /in/self-hosted-n8n, /in/ai-automation-apps (OpenClaw, Hermes Agent, managed n8n, Paperclip),
 * /in/applications/hermes-agent and /in/computers-for-ai-agents.
 * 24-month prices, pre-GST, read on all four pages on 23 December 2026.
 * Not confirmed on that date, so not claimed anywhere: whether the referral 20% applies to VM plans.
 */
export const VM_VERIFIED = "23 December 2026";

export type VmPlan = {
    name: "VM 1" | "VM 2" | "VM 3" | "VM 4";
    sale: number;
    regular: number;
    off: number;
    renewal: number;
    termTotal: number;
    vcpu: number;
    ramGb: number;
    diskGb: number;
    bandwidthTb: number;
};

export const VM_PLANS: readonly VmPlan[] = [
    { name: "VM 1", sale: 499, regular: 1329, off: 62, renewal: 799, termTotal: 11976, vcpu: 1, ramGb: 4, diskGb: 40, bandwidthTb: 4 },
    { name: "VM 2", sale: 649, regular: 1799, off: 64, renewal: 1099, termTotal: 15576, vcpu: 2, ramGb: 6, diskGb: 80, bandwidthTb: 8 },
    { name: "VM 3", sale: 849, regular: 2199, off: 61, renewal: 1399, termTotal: 20376, vcpu: 3, ramGb: 8, diskGb: 120, bandwidthTb: 12 },
    { name: "VM 4", sale: 999, regular: 2499, off: 60, renewal: 1699, termTotal: 23976, vcpu: 4, ramGb: 10, diskGb: 160, bandwidthTb: 16 },
];

export const VM_REFERRAL_URL = "https://www.hostinger.com/in/ai-automation-apps?REFERRALCODE=mohitkoli";

export const VPS_REGIONS = ["North America", "Europe", "Asia", "South America"] as const;
export const VPS_OS_TEMPLATES = ["Ubuntu", "Debian", "AlmaLinux", "Rocky Linux", "CentOS", "Fedora", "Alpine Linux"] as const;

/** Sale price with the extra 20% applied. */
export const withCode = (sale: number) => Math.round(sale * 0.8 * 100) / 100;

/** ₹1,099 or ₹879.20 — whole rupees stay whole, paise always show two digits. */
export const inr = (n: number) =>
    "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
