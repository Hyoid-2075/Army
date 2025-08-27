
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton } from '@ionic/react';
import { supabase } from '../lib/supabase';
import { TABLES } from '../lib/tables';
import { useState } from 'react';

export default function RowEditor() {
  const { table } = useParams();
  const nav = useNavigate();
  const meta = TABLES.find(t => t.name === table);
  const location = useLocation();
  const initRow = (location.state && location.state.row) || {};
  const [row, setRow] = useState(initRow);
  const editableCols = meta?.editableCols || [];

  async function save() {
    if (!meta?.editable) return;
    const values = {};
    for (const c of editableCols) values[c] = row[c];
    const { error } = await supabase.from(table).update(values).eq('id', row.id);
    if (!error) nav(-1);
    else alert(error.message || String(error));
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>แก้ไขแถวใน {table}</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {!meta?.editable && <p>ตารางนี้อ่านอย่างเดียว</p>}
        {editableCols.map(c => (
          <IonItem key={c}>
            <IonLabel position="stacked">{c}</IonLabel>
            <IonInput value={row[c] ?? ''} onIonInput={e => setRow(prev => ({...prev, [c]: e.detail.value}))} />
          </IonItem>
        ))}
        {meta?.editable && <IonButton expand="block" className="ion-margin-top" onClick={save}>บันทึก</IonButton>}
        <IonButton expand="block" fill="outline" className="ion-margin-top" onClick={() => nav(-1)}>กลับ</IonButton>
      </IonContent>
    </IonPage>
  );
}
