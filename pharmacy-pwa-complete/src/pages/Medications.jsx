
import { useEffect, useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonSearchbar } from '@ionic/react';
import { supabase } from '../lib/supabase';

export default function Medications() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => { fetchData(); }, []);

  async function fetchData(term='') {
    let query = supabase.from('medications')
      .select('id,code,name,dosage_form,strength')
      .order('code', { ascending: true });
    if (term) query = query.ilike('name', `%${term}%`);
    const { data, error } = await query;
    if (!error) setRows(data || []);
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>รายการยา</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent>
        <IonSearchbar value={q} onIonInput={(e)=>{ const v=e.detail.value||''; setQ(v); fetchData(v); }} placeholder="ค้นหาชื่อยา"/>
        <IonList>
          {rows.map(r => (
            <IonItem key={r.id}>
              <IonLabel>
                <h2>{r.code} — {r.name}</h2>
                <p>{r.dosage_form} • {r.strength}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
