
import { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonTextarea } from '@ionic/react';
import { supabase } from '../lib/supabase';

export default function LabelPrint() {
  const [dispensingId, setDispensingId] = useState('');
  const [result, setResult] = useState('');

  async function run() {
    setResult('');
    if (!dispensingId) return;
    const { data, error } = await supabase.rpc('fn_print_label_th', { p_dispensing_id: dispensingId });
    if (error) { setResult(String(error.message||error)); return; }
    setResult(data || '');
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>พิมพ์ฉลาก (จำลอง)</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">dispensing_id</IonLabel>
          <IonInput value={dispensingId} placeholder="กรอก UUID ของ dispensing_events" onIonInput={e=>setDispensingId(e.detail.value)} />
        </IonItem>
        <IonButton expand="block" onClick={run} className="ion-margin-top">สร้างฉลาก</IonButton>
        <IonItem className="ion-margin-top">
          <IonLabel position="stacked">ผลลัพธ์</IonLabel>
          <IonTextarea value={result} autoGrow readonly />
        </IonItem>
      </IonContent>
    </IonPage>
  );
}
