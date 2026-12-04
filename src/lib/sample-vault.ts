/**
 * sample-vault.ts
 * The made-up receipts shown in the sample vault on the landing page. The shops are invented, so no real business is named.
 * "state" is how the warranty badge looks: on (a warranty still running), over (ended), none (a receipt kept for the records).
 */
export type VaultSet = 'home' | 'work';
export interface SampleLine { name: string; price: string }
export interface SampleReceipt {
  set: VaultSet;
  shop: string;
  date: string;
  items: SampleLine[];
  total: string;
  warranty: string;
  state: 'on' | 'over' | 'none';
}

export const SAMPLE_RECEIPTS: SampleReceipt[] = [
  { set: 'home', shop: 'Corner Appliances', date: '12 Oct 2026', items: [{ name: 'Kettle 1.7L', price: '89.00' }, { name: 'Toaster 4 slice', price: '79.00' }], total: '168.00', warranty: 'Warranty to Oct 2028', state: 'on' },
  { set: 'home', shop: 'Hartley Hardware', date: '3 Sep 2026', items: [{ name: 'Cordless drill 18V', price: '249.00' }, { name: 'Drill bit set', price: '34.00' }], total: '283.00', warranty: 'Warranty to Sep 2029', state: 'on' },
  { set: 'home', shop: 'Northside Electrical', date: '21 Jun 2026', items: [{ name: 'Washing machine 8kg', price: '1099.00' }], total: '1099.00', warranty: 'Warranty to Jun 2028', state: 'on' },
  { set: 'home', shop: 'Brightwave Tech', date: '8 Mar 2026', items: [{ name: 'Laptop 14 inch', price: '1599.00' }, { name: 'Laptop sleeve', price: '39.00' }], total: '1638.00', warranty: 'Warranty to Mar 2027', state: 'on' },
  { set: 'home', shop: 'Ashgrove Furniture', date: '14 Feb 2026', items: [{ name: 'Two seat sofa', price: '1290.00' }], total: '1290.00', warranty: 'Warranty to Feb 2029', state: 'on' },
  { set: 'home', shop: 'Tidewater Outdoor', date: '30 Nov 2025', items: [{ name: 'Four person tent', price: '389.00' }, { name: 'Sleeping bag', price: '119.00' }], total: '508.00', warranty: 'Warranty ended Nov 2026', state: 'over' },
  { set: 'work', shop: 'Ridgeline Tyres', date: '2 Oct 2026', items: [{ name: 'Van tyres x2', price: '412.00' }, { name: 'Wheel balance', price: '36.00' }], total: '448.00', warranty: 'Warranty to Oct 2027', state: 'on' },
  { set: 'work', shop: 'Proline Tools', date: '17 Aug 2026', items: [{ name: 'Angle grinder 125mm', price: '179.00' }, { name: 'Cutting discs', price: '24.50' }], total: '203.50', warranty: 'Warranty to Aug 2028', state: 'on' },
  { set: 'work', shop: 'Eastbank Electrical', date: '9 Jul 2026', items: [{ name: 'Cable 2.5mm 100m', price: '138.00' }, { name: 'Safety switch', price: '54.00' }], total: '192.00', warranty: 'Kept for your records', state: 'none' },
  { set: 'work', shop: 'Safeguard Workwear', date: '5 Jul 2026', items: [{ name: 'Safety boots', price: '169.00' }, { name: 'Hi-vis jacket', price: '59.00' }], total: '228.00', warranty: 'Kept for your records', state: 'none' },
  { set: 'work', shop: 'Southgate Fuel', date: '28 Nov 2026', items: [{ name: 'Diesel 62.4L', price: '148.62' }], total: '148.62', warranty: 'Kept for your records', state: 'none' },
  { set: 'work', shop: 'Hartley Hardware', date: '14 Nov 2026', items: [{ name: 'Treated timber 90x45', price: '284.00' }, { name: 'Screws box', price: '31.00' }], total: '315.00', warranty: 'Kept for your records', state: 'none' },
];

export const SAMPLE_SEARCHES = ['kettle', 'drill', 'tyres', 'diesel'];
