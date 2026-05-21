import { Redirect, Route } from "react-router-dom";
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { homeOutline, layersOutline, peopleOutline } from "ionicons/icons";

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
// import "@ionic/react/css/palettes/dark.system.css";

/* Theme variables */
import "./theme/variables.css";
import { useAuth } from "@/context/AuthContext";
import LoginPage from "@/pages/login/LoginPage";
import InventoryPage from "@/pages/app/inventory/InventoryPage";
import CustomerPage from "@/pages/app/customer/CustomerPage";
import ReportPage from "@/pages/app/report/ReportPage";
import HomePage from "@/pages/app/home/HomePage";

setupIonicReact();

const App: React.FC = () => {
  const { authenticated, loading } = useAuth();

  if (loading) {
    return <IonApp>Loading...</IonApp>;
  }

  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          {/* PUBLIC ROUTE */}
          <Route
            exact
            path="/login"
            render={() =>
              !authenticated ? <LoginPage /> : <Redirect to="/app/home" />
            }
          />

          {/* PROTECTED ROUTES WRAPPED IN TABS */}
          <Route
            path="/app"
            render={() =>
              authenticated ? (
                <IonTabs>
                  <IonRouterOutlet>
                    <Route exact path="/app/home" render={() => <HomePage />} />
                    <Route
                      exact
                      path="/app/inventory"
                      render={() => <InventoryPage />}
                    />
                    <Route
                      path="/app/customers"
                      render={() => <CustomerPage />}
                    />
                    <Route path="/app/reports" render={() => <ReportPage />} />

                    <Route exact path="/app">
                      <Redirect to="/app/home" />
                    </Route>
                  </IonRouterOutlet>

                  <IonTabBar slot="bottom" className="shadow">
                    <IonTabButton tab="home" href="/app/home">
                      <IonIcon aria-hidden="true" icon={homeOutline} />
                      <IonLabel>Home</IonLabel>
                    </IonTabButton>
                    <IonTabButton tab="inventory" href="/app/inventory">
                      <IonIcon aria-hidden="true" icon={layersOutline} />
                      <IonLabel>Inventory</IonLabel>
                    </IonTabButton>
                    <IonTabButton tab="customers" href="/app/customers">
                      <IonIcon aria-hidden="true" icon={peopleOutline} />
                      <IonLabel>Customers</IonLabel>
                    </IonTabButton>
                    <IonTabButton tab="reports" href="/app/reports">
                      <IonIcon aria-hidden="true" icon={peopleOutline} />
                      <IonLabel>Reports</IonLabel>
                    </IonTabButton>
                  </IonTabBar>
                </IonTabs>
              ) : (
                <Redirect to="/login" />
              )
            }
          />

          <Route exact path="/">
            <Redirect to={authenticated ? "/app/inventory" : "/login"} />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
