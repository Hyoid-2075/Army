
export const TABLES = [
  { name: 'patients', label: 'ผู้ป่วย (patients)', editable: false },
  { name: 'encounters', label: 'การมารับบริการ (encounters)', editable: false },
  { name: 'prescriptions', label: 'ใบสั่งยา (prescriptions)', editable: false },
  { name: 'prescription_items', label: 'รายการยาในใบสั่ง (prescription_items)', editable: false },
  { name: 'dispensing_events', label: 'การจ่ายยา (dispensing_events)', editable: false },
  { name: 'medications', label: 'รายการยา (medications)', editable: false },
  { name: 'ingredients', label: 'ส่วนประกอบยา (ingredients)', editable: false },
  { name: 'drug_classes', label: 'กลุ่มยา (drug_classes)', editable: false },
  { name: 'inventory_locations', label: 'คลังยา (inventory_locations)', editable: false },
  { name: 'inventory_items', label: 'ล็อตและคงคลัง (inventory_items)', editable: true, editableCols: ['lot_no','expiry_date','quantity_on_hand','min_level'] },
  { name: 'inventory_transactions', label: 'ประวัติการเคลื่อนไหว (inventory_transactions)', editable: false },
  { name: 'patient_allergies', label: 'แพ้ยา (patient_allergies)', editable: false },
  // views
  { name: 'v_low_stock', label: 'รายงานสต็อกต่ำ (view)', editable: false },
  { name: 'v_expiry_30d', label: 'หมดอายุ ≤ 30 วัน (view)', editable: false },
  { name: 'v_expiry_90d', label: 'หมดอายุ ≤ 90 วัน (view)', editable: false },
  { name: 'v_expiry_180d', label: 'หมดอายุ ≤ 180 วัน (view)', editable: false },
];
