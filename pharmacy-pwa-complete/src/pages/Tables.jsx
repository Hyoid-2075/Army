
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel } from '@ionic/react';
import { TABLES } from '../lib/tables';

export default function Tables() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>ตารางทั้งหมด (เหมือน Table Editor)</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {TABLES.map(t => (
            <IonItem key={t.name} routerLink={`/table/${t.name}`}>
              <IonLabel>{t.label}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
