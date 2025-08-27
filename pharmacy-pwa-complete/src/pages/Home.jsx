
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel } from '@ionic/react';

export default function Home() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>Hospital Pharmacy</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          <IonItem routerLink="/meds"><IonLabel>รายการยา (medications)</IonLabel></IonItem>
          <IonItem routerLink="/lowstock"><IonLabel>สต็อกต่ำกว่าขั้นต่ำ</IonLabel></IonItem>
          <IonItem routerLink="/expiry30d"><IonLabel>ยาหมดอายุ ≤ 30 วัน</IonLabel></IonItem>
          <IonItem routerLink="/expiry90d"><IonLabel>ยาหมดอายุ ≤ 90 วัน</IonLabel></IonItem>
          <IonItem routerLink="/expiry180d"><IonLabel>ยาหมดอายุ ≤ 180 วัน</IonLabel></IonItem>
          <IonItem routerLink="/expiry270d"><IonLabel>ยาหมดอายุ ≤ 270 วัน</IonLabel></IonItem>
          <IonItem routerLink="/label"><IonLabel>พิมพ์ฉลาก (จำลอง fn_print_label_th)</IonLabel></IonItem>
          <IonItem routerLink="/patient"><IonLabel>ค้นหาผู้ป่วยตาม HN</IonLabel></IonItem>
          <IonItem routerLink="/tables"><IonLabel>ตารางทั้งหมด (Table Editor)</IonLabel></IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
}
