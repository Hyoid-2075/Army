
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonButtons } from '@ionic/react';
import { supabase } from '../lib/supabase';
import { TABLES } from '../lib/tables';

const PAGE_SIZE = 50;

export default function TableRows() {
  const { table } = useParams();
  const nav = useNavigate();
  const meta = TABLES.find(t => t.name === table);
  const [rows, setRows] = useState([]);
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(PAGE_SIZE-1);

  useEffect(() => { setFrom(0); setTo(PAGE_SIZE-1); fetchRows(0, PAGE_SIZE-1); }, [table]);

  async function fetchRows(f, t) {
    const { data, error } = await supabase.from(table).select('*').range(f, t);
    if (!error) setRows(data || []);
  }

  const next = () => { const nf = from+PAGE_SIZE; const nt = to+PAGE_SIZE; setFrom(nf); setTo(nt); fetchRows(nf, nt); };
  const prev = () => { const nf = Math.max(0, from-PAGE_SIZE); const nt = nf+PAGE_SIZE-1; setFrom(nf); setTo(nt); fetchRows(nf, nt); };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{meta?.label || table}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => nav(`/`)}>หน้าแรก</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {rows.map((r, i) => (
            <IonItem key={i} routerLink={`/table/${table}/row/${encodeURIComponent(r.id ?? i)}`} state={{ row: r, table }}>
              <IonLabel>
                <h2>#{i+1+from}</h2>
                <p>{JSON.stringify(r)}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
        <div style={{display:'flex', gap:8, padding:12}}>
          <IonButton onClick={prev} disabled={from===0}>ก่อนหน้า</IonButton>
          <IonButton onClick={next}>ถัดไป</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}
