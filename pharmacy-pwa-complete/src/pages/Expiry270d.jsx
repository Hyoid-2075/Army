
import { useEffect, useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel } from '@ionic/react';
import { supabase } from '../lib/supabase';

export default function Expiry270d() {
  const [rows, setRows] = useState([]);

  useEffect(() => { fetchData(); }, []);

  async function fetchData() {
    const cutoff = new Date(Date.now() + 270*24*60*60*1000).toISOString();
    const { data, error } = await supabase
      .from('inventory_items')
      .select('medication_id, lot_no, expiry_date, quantity_on_hand')
      .lte('expiry_date', cutoff)
      .order('expiry_date', { ascending: true });
    if (error) return;
    const meds = await supabase.from('medications').select('id,name');
    const map = new Map((meds.data||[]).map(m => [m.id, m.name]));
    setRows((data||[]).map(r => ({...r, med_name: map.get(r.medication_id)||'-'})));
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>หมดอายุ ≤ 270 วัน</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {rows.map((r, i) => (
            <IonItem key={i}>
              <IonLabel>
                <h2>{r.med_name}</h2>
                <p>LOT: {r.lot_no} • EXP: {String(r.expiry_date).slice(0,10)} • QOH: {r.quantity_on_hand}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
