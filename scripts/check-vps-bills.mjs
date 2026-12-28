// Run with node scripts/check-vps-bills.mjs. Needs Node 22.18+ (imports TypeScript directly).
// Expected bills are the "Today you pay" totals printed on Hostinger's plan cards, 28 December 2026.
import assert from "node:assert/strict";
import { VPS_PLANS, vpsBill } from "../src/data/hostinger-vps.ts";

const CARDS = {
    "KVM 1": { 12: 8388, 24: 14376 },
    "KVM 2": { 12: 11148, 24: 19176 },
    "KVM 4": { 12: 15108, 24: 26376 },
    "KVM 8": { 12: 30228, 24: 52776 },
};
for (const plan of VPS_PLANS) {
    for (const term of [12, 24]) assert.equal(vpsBill(plan, term, term).first, CARDS[plan.name][term], plan.name);
    // The "which term to pick" advice on the KVM page: monthly wins to month 4, loses by month 6.
    assert.ok(vpsBill(plan, 1, 4).total < CARDS[plan.name][12], `${plan.name} month 4`);
    assert.ok(vpsBill(plan, 1, 6).total > CARDS[plan.name][12], `${plan.name} month 6`);
}
const [kvm1, kvm2, kvm4] = VPS_PLANS;
assert.ok(vpsBill(kvm4, 1, 5).total > CARDS["KVM 4"][12]);
assert.equal(vpsBill(kvm1, 12, 24).total, 22176);
assert.deepEqual([24, 12, 1].map((t) => vpsBill(kvm2, t, 48).total), [47952, 61512, 99852]);
assert.equal(vpsBill(kvm1, 24, 36).paidMonths, 48); // terms are billed whole
console.log("VPS bills OK");
