import { useState, ReactNode } from "react";
import {
  LayoutDashboard,
  CalendarRange,
  Cpu,
  LayoutGrid,
  CalendarX2,
  FileText,
  PlusCircle,
  Building2,
  Wrench,
  Clock,
  GraduationCap,
  Library,
  Users,
  BookOpen,
  UsersRound,
  CalendarDays,
  Shield,
  UserCog,
  Truck,
  ChevronDown,
  ChevronRight,
  Search,
  LogOut,
  Bell,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { cn } from "../ui/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Separator } from "../ui/separator";

export type RouteKey =
  | "inicio"
  | "planificacion"
  | "solver"
  | "plantillas"
  | "excepciones"
  | "solicitudes-list"
  | "solicitudes-nueva"
  | "ambientes"
  | "equipos"
  | "bloques"
  | "facultades"
  | "carreras"
  | "profesores"
  | "coordinadores"
  | "asignaturas"
  | "grupos"
  | "periodos"
  | "usuarios"
  | "roles"
  | "operadores";

type NavGroup = {
  label: string;
  items: { key: RouteKey; label: string; icon: any }[];
};

const NAV: NavGroup[] = [
  {
    label: "General",
    items: [{ key: "inicio", label: "Inicio", icon: LayoutDashboard }],
  },
  {
    label: "Planificación",
    items: [
      { key: "planificacion", label: "Ver planificación", icon: CalendarRange },
      { key: "solver", label: "Generar con solver", icon: Cpu },
      { key: "plantillas", label: "Plantillas", icon: LayoutGrid },
      { key: "excepciones", label: "Excepciones", icon: CalendarX2 },
    ],
  },
  {
    label: "Solicitudes",
    items: [
      { key: "solicitudes-list", label: "Listar solicitudes", icon: FileText },
      { key: "solicitudes-nueva", label: "Crear solicitud", icon: PlusCircle },
    ],
  },
  {
    label: "Espacios",
    items: [
      { key: "ambientes", label: "Ambientes", icon: Building2 },
      { key: "equipos", label: "Equipos", icon: Wrench },
      { key: "bloques", label: "Bloques horarios", icon: Clock },
    ],
  },
  {
    label: "Académico",
    items: [
      { key: "facultades", label: "Facultades", icon: GraduationCap },
      { key: "carreras", label: "Carreras", icon: Library },
      { key: "profesores", label: "Profesores", icon: Users },
      { key: "coordinadores", label: "Coordinadores", icon: UserCog },
      { key: "asignaturas", label: "Asignaturas", icon: BookOpen },
      { key: "grupos", label: "Grupos", icon: UsersRound },
      { key: "periodos", label: "Periodos", icon: CalendarDays },
    ],
  },
  {
    label: "Seguridad",
    items: [
      { key: "usuarios", label: "Usuarios", icon: Users },
      { key: "roles", label: "Roles", icon: Shield },
      { key: "operadores", label: "Operadores logísticos", icon: Truck },
    ],
  },
];

export const ROUTE_TITLES: Record<RouteKey, { title: string; crumbs: string[] }> = {
  inicio: { title: "Inicio", crumbs: ["Inicio"] },
  planificacion: { title: "Planificación", crumbs: ["Planificación", "Ver planificación"] },
  solver: { title: "Generar planificación", crumbs: ["Planificación", "Solver"] },
  plantillas: { title: "Plantillas de reserva", crumbs: ["Planificación", "Plantillas"] },
  excepciones: { title: "Excepciones de reserva", crumbs: ["Planificación", "Excepciones"] },
  "solicitudes-list": { title: "Solicitudes", crumbs: ["Solicitudes"] },
  "solicitudes-nueva": { title: "Nueva solicitud", crumbs: ["Solicitudes", "Nueva"] },
  ambientes: { title: "Ambientes", crumbs: ["Espacios", "Ambientes"] },
  equipos: { title: "Equipos de ambiente", crumbs: ["Espacios", "Equipos"] },
  bloques: { title: "Bloques horarios", crumbs: ["Espacios", "Bloques horarios"] },
  facultades: { title: "Facultades", crumbs: ["Académico", "Facultades"] },
  carreras: { title: "Carreras", crumbs: ["Académico", "Carreras"] },
  profesores: { title: "Profesores", crumbs: ["Académico", "Profesores"] },
  coordinadores: { title: "Coordinadores", crumbs: ["Académico", "Coordinadores"] },
  asignaturas: { title: "Asignaturas", crumbs: ["Académico", "Asignaturas"] },
  grupos: { title: "Grupos", crumbs: ["Académico", "Grupos"] },
  periodos: { title: "Periodos académicos", crumbs: ["Académico", "Periodos"] },
  usuarios: { title: "Usuarios", crumbs: ["Seguridad", "Usuarios"] },
  roles: { title: "Roles", crumbs: ["Seguridad", "Roles"] },
  operadores: { title: "Operadores logísticos", crumbs: ["Seguridad", "Operadores"] },
};

export function Shell({
  route,
  onNavigate,
  children,
  onLogout,
}: {
  route: RouteKey;
  onNavigate: (r: RouteKey) => void;
  children: ReactNode;
  onLogout: () => void;
}) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    General: true,
    Planificación: true,
    Solicitudes: true,
    Espacios: true,
    Académico: false,
    Seguridad: false,
  });
  const meta = ROUTE_TITLES[route];

  return (
    <div className="min-h-screen flex bg-muted/40 text-foreground">
      <aside className="w-64 shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        <div className="h-14 px-4 flex items-center gap-2 border-b border-sidebar-border">
          <div className="size-8 bg-primary text-primary-foreground flex items-center justify-center">
            <GraduationCap className="size-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm">Aulas UAM</div>
            <div className="text-xs text-muted-foreground">Gestión de espacios</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
          {NAV.map((group) => {
            const open = openGroups[group.label];
            return (
              <div key={group.label}>
                <button
                  onClick={() =>
                    setOpenGroups((s) => ({ ...s, [group.label]: !s[group.label] }))
                  }
                  className="w-full flex items-center justify-between px-2 py-1.5 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  <span>{group.label}</span>
                  {open ? (
                    <ChevronDown className="size-3.5" />
                  ) : (
                    <ChevronRight className="size-3.5" />
                  )}
                </button>
                {open && (
                  <div className="mt-0.5 space-y-0.5">
                    {group.items.map(({ key, label, icon: Icon }) => {
                      const active = route === key;
                      return (
                        <button
                          key={key}
                          onClick={() => onNavigate(key)}
                          className={cn(
                            "w-full flex items-center gap-2.5 px-2.5 py-1.5 text-sm border-l-2 transition-colors",
                            active
                              ? "bg-sidebar-accent border-primary text-sidebar-accent-foreground"
                              : "border-transparent text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                          )}
                        >
                          <Icon className="size-4 shrink-0" />
                          <span className="truncate">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="p-3 border-t border-sidebar-border text-xs text-muted-foreground">
          v1.0 · Sistema Académico
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-background border-b border-border flex items-center px-6 gap-4">
          <div className="text-sm text-muted-foreground flex items-center gap-1.5">
            {meta.crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-border">/</span>}
                <span className={i === meta.crumbs.length - 1 ? "text-foreground" : ""}>
                  {c}
                </span>
              </span>
            ))}
          </div>
          <div className="flex-1" />
          <div className="relative hidden md:block">
            <Search className="size-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar…" className="h-9 w-72 pl-8" />
          </div>
          <Button variant="ghost" size="icon" className="size-9">
            <Bell className="size-4" />
          </Button>
          <Separator orientation="vertical" className="h-7" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:bg-muted px-2 py-1 rounded-sm">
                <Avatar className="size-8 rounded-sm">
                  <AvatarFallback className="rounded-sm bg-primary text-primary-foreground text-xs">
                    AC
                  </AvatarFallback>
                </Avatar>
                <div className="text-left leading-tight hidden sm:block">
                  <div className="text-sm">Admin Coordinador</div>
                  <div className="text-xs text-muted-foreground">admin@UAM.edu</div>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Perfil</DropdownMenuItem>
              <DropdownMenuItem>Preferencias</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout} className="text-destructive">
                <LogOut className="size-4" /> Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="px-6 py-6 max-w-[1400px] mx-auto w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="text-foreground">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
