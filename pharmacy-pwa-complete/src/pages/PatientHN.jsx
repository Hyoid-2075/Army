
import { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonList } from '@ionic/react';
import { supabase } from '../lib/supabase';

export default function PatientHN() {
  const [hn, setHn] = useState('HN0001');
  const [rows, setRows] = useState([]);

  async function search() {
    const { data: pat } = await supabase.from('patients').select('id').eq('hospital_no', hn).single();
    if (!pat?.id) { setRows([]); return; }
    const { data: encs } = await supabase.from('encounters').select('id').eq('patient_id', pat.id);
    const encIds = new Set((encs||[]).map(e=>e.id));
    const { data: prs } = await supabase.from('prescriptions').select('id,encounter_id');
    const prIds = new Set((prs||[]).filter(p=>encIds.has(p.encounter_id)).map(p=>p.id));
    const { data: pis } = await supabase.from('prescription_items').select('id,prescription_id,medication_id');
    const piIds = new Set((pis||[]).filter(pi=>prIds.has(pi.prescription_id)).map(pi=>pi.id));
    const { data: des } = await supabase.from('dispensing_events').select('prescription_item_id, dispensed_at, quantity, medication_id').order('dispensed_at', {ascending:false});
    const { data: meds } = await supabase.from('medications').select('id,name');
    const medMap = new Map((meds||[]).map(m => [m.id, m.name]));
    const out = (des||[]).filter(x=>piIds.has(x.prescription_item_id)).map(x=>({
      ...x, med_name: medMap.get(x.medication_id)||'-'
    }));
    setRows(out);
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>ค้นหาผู้ป่วยตาม HN</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">HN</IonLabel>
          <IonInput value={hn} onIonInput={e=>setHn(e.detail.value)} />
        </IonItem>
        <IonButton expand="block" onClick={search} className="ion-margin-top">ค้นหา</IonButton>
        <IonList className="ion-margin-top">
          {rows.map((r,i)=> (
            <IonItem key={i}>
              <IonLabel>
                <h2>{r.med_name}</h2>
                <p>จ่าย: {String(r.dispensed_at).slice(0,16)} • Qty: {r.quantity}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
