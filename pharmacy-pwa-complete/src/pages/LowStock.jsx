
import { useEffect, useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel } from '@ionic/react';
import { supabase } from '../lib/supabase';

export default function LowStock() {
  const [rows, setRows] = useState([]);

  useEffect(() => { fetchData(); }, []);

  async function fetchData() {
    const { data, error } = await supabase.from('v_low_stock').select('location_id, medication_id, qty, min_level');
    if (error) return;
    const { data: locs } = await supabase.from('inventory_locations').select('id,code');
    const { data: meds } = await supabase.from('medications').select('id,code,name');
    const locMap = new Map((locs||[]).map(l => [l.id, l.code]));
    const medMap = new Map((meds||[]).map(m => [m.id, `${m.code} — ${m.name}`]));
    setRows((data||[]).map(r => ({
      ...r,
      location_code: locMap.get(r.location_id) || '-',
      med_label: medMap.get(r.medication_id) || '-'
    })));
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>สต็อกต่ำกว่าขั้นต่ำ</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {rows.map((r, i) => (
            <IonItem key={i}>
              <IonLabel>
                <h2>{r.location_code} • {r.med_label}</h2>
                <p>คงเหลือ: {r.qty} / ขั้นต่ำ: {r.min_level}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
