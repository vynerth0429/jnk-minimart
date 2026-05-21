import { IonContent, IonPage } from "@ionic/react";

import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <IonPage>
      <IonContent fullscreen>
        <main className="min-h-screen px-8 flex flex-col items-center justify-center gap-12">
          <section className="flex flex-col items-center">
            {/* <Image
          src="/logo/jnk_filled.png"
          alt="Logo"
          width={120}
          height={120}
          loading="eager"
        /> */}
            <span className="text-3xl font-bold text-center text-primary">
              Welcome to J&K Mart
            </span>

            <span className="text-surface-text-variant">
              Sign-in to manage your store
            </span>
          </section>

          <section className="w-full px-6 py-8 flex flex-col gap-4 bg-white border rounded-2xl">
            <button
              className="btn btn-gradient btn-primary btn-lg w-full"
              onClick={login}
            >
              {/* {loading ? (
            <span className="loading loading-spinner loading-lg loading-primary"></span>
          ) : (
            <Image
              src="/logo/google.png"
              alt="Google Logo"
              width={24}
              height={24}
              loading="eager"
            />
          )} */}
              Sign in with Google
            </button>

            <span className="text-xs text-center text-surface-text-variant">
              Only authorized accounts can access J&K Mart dashboard.
            </span>
          </section>

          <section>
            <span className="text-xs text-surface-text-variant">
              © 2026 J&K Mart - Ellezo Merchant System
            </span>
          </section>
        </main>
      </IonContent>
    </IonPage>
  );
}
