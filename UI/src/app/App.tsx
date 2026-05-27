import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router";
import { Shell, type RouteKey } from "./components/layout/Shell";
import { LoginPage } from "./pages/Login";
import { InicioPage } from "./pages/Inicio";
import { SolicitudesListPage, SolicitudWizardPage } from "./pages/Solicitudes";
import { PlanificacionPage } from "./pages/Planificacion";
import { SolverPage } from "./pages/Solver";
import { PlantillasPage } from "./pages/Plantillas";
import { ExcepcionesPage } from "./pages/Excepciones";
import { AmbientesPage } from "./pages/Ambientes";
import { CatalogoPage } from "./pages/Catalogos";
import { Toaster } from "./components/ui/sonner";
import { clearToken, getToken } from "./lib/auth";

export default function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <AppRoutes />
      <Toaster />
    </BrowserRouter>
  );
}

function AppRoutes() {
  const [auth, setAuth] = useState(() => Boolean(getToken()));
  const navigate = useNavigate();
  const location = useLocation();
  const route = useMemo(() => routeFromPath(location.pathname), [location.pathname]);

  function handleNavigate(nextRoute: RouteKey) {
    navigate(pathForRoute(nextRoute));
  }

  function handleLogout() {
    clearToken();
    setAuth(false);
    navigate("/login", { replace: true });
  }

  if (!auth) {
    return (
      <Routes>
        <Route
          path="/login"
          element={
            <LoginPage
              onLogin={() => {
                setAuth(true);
                navigate("/inicio", { replace: true });
              }}
            />
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  function render(routeKey: RouteKey) {
    switch (routeKey) {
      case "inicio":
        return <InicioPage onNavigate={handleNavigate} />;
      case "solicitudes-list":
        return <SolicitudesListPage onNavigate={handleNavigate} />;
      case "solicitudes-nueva":
        return <SolicitudWizardPage onNavigate={handleNavigate} />;
      case "planificacion":
        return <PlanificacionPage />;
      case "solver":
        return <SolverPage />;
      case "plantillas":
        return <PlantillasPage />;
      case "excepciones":
        return <ExcepcionesPage />;
      case "ambientes":
        return <AmbientesPage />;
      default:
        return <CatalogoPage route={routeKey} />;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/inicio" replace />} />
      <Route
        path="*"
        element={
          <Shell route={route} onNavigate={handleNavigate} onLogout={handleLogout}>
            {render(route)}
          </Shell>
        }
      />
    </Routes>
  );
}

const ROUTE_PATHS: Record<RouteKey, string> = {
  inicio: "/inicio",
  planificacion: "/planificacion",
  solver: "/solver",
  plantillas: "/plantillas",
  excepciones: "/excepciones",
  "solicitudes-list": "/solicitudes",
  "solicitudes-nueva": "/solicitudes/nueva",
  ambientes: "/ambientes",
  equipos: "/equipos",
  bloques: "/bloques",
  facultades: "/facultades",
  carreras: "/carreras",
  profesores: "/profesores",
  coordinadores: "/coordinadores",
  asignaturas: "/asignaturas",
  grupos: "/grupos",
  periodos: "/periodos",
  usuarios: "/usuarios",
  roles: "/roles",
  operadores: "/operadores",
};

function pathForRoute(route: RouteKey) {
  return ROUTE_PATHS[route];
}

function routeFromPath(pathname: string): RouteKey {
  const route = Object.entries(ROUTE_PATHS).find(([, path]) => path === pathname)?.[0];
  return (route as RouteKey | undefined) ?? "inicio";
}

function routerBasename() {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
  return baseUrl === "" ? "/" : baseUrl;
}
