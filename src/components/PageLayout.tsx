import {
  IonContent,
  IonHeader,
  IonImg,
  IonPage,
  IonToolbar,
} from "@ionic/react";

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <IonPage>
      {/* 🌟 The Global Header lives here once */}
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-white">
          <div className="h-full px-2 flex items-center justify-between">
            <section className="flex items-center gap-1">
              <div className="w-12 h-12">
                <IonImg src="/logo/jnk_filled.png" alt="Logo" />
              </div>

              <span className="text-lg font-bold text-primary">J&K Mart</span>
            </section>

            <section>
              <button
                className="btn btn-circle btn-text"
                onClick={() => {}}
              ></button>
            </section>
          </div>
        </IonToolbar>
      </IonHeader>

      {/* This renders your page content perfectly balanced beneath the toolbar */}
      <IonContent fullscreen>{children}</IonContent>
    </IonPage>
  );
};

export default PageLayout;
