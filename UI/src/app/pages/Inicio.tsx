import {
  Building2,
  FileText,
  CalendarRange,
  CalendarX2,
  PlusCircle,
  Cpu,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "../components/layout/Shell";
import type { RouteKey } from "../components/layout/Shell";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/common/StatusBadge";

const STATS = [
  {
    label: "Ambientes activos",
    value: "42",
    sub: "3 inactivos",
    icon: Building2,
    tone: "success" as const,
  },
  {
    label: "Solicitudes pendientes",
    value: "7",
    sub: "2 en proceso",
    icon: FileText,
    tone: "warning" as const,
  },
  {
    label: "Reservas hoy",
    value: "128",
    sub: "12 con excepción",
    icon: CalendarRange,
    tone: "info" as const,
  },
  {
    label: "Excepciones activas",
    value: "5",
    sub: "esta semana",
    icon: CalendarX2,
    tone: "neutral" as const,
  },
];

const ALERTS = [
  {
    title: "Aula A-201 sin asignación",
    detail: "El solver no encontró espacio para 2 grupos del periodo 2026-I.",
    tone: "danger" as const,
  },
  {
    title: "3 solicitudes sin procesar",
    detail: "Coordinación de Ingeniería tiene solicitudes con más de 5 días.",
    tone: "warning" as const,
  },
  {
    title: "Aula B-103 inactiva",
    detail: "Mantenimiento programado hasta el 28/05.",
    tone: "info" as const,
  },
];

export function InicioPage({ onNavigate }: { onNavigate: (r: RouteKey) => void }) {
  return (
    <div>
      <PageHeader
        title="Buen día, Admin"
        description="Resumen operativo del sistema · martes, 26 de mayo de 2026"
        actions={
          <Button onClick={() => onNavigate("solver")} className="gap-2">
            <Cpu className="size-4" /> Ejecutar solver
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {STATS.map((s) => (
          <Card key={s.label} className="p-4 rounded-sm">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="mt-1" style={{ fontSize: "1.75rem", fontWeight: 500 }}>
                  {s.value}
                </div>
                <StatusBadge tone={s.tone} className="mt-2">
                  {s.sub}
                </StatusBadge>
              </div>
              <div className="size-9 bg-muted flex items-center justify-center text-muted-foreground">
                <s.icon className="size-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 rounded-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3>Alertas operativas</h3>
              <p className="text-sm text-muted-foreground">
                Eventos que requieren atención del equipo académico
              </p>
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              Ver todas <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <div className="space-y-2">
            {ALERTS.map((a, i) => (
              <div
                key={i}
                className="flex items-start gap-3 border border-border p-3 bg-background"
              >
                <div className="mt-0.5 text-muted-foreground">
                  <AlertTriangle className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{a.title}</span>
                    <StatusBadge tone={a.tone}>
                      {a.tone === "danger"
                        ? "Crítico"
                        : a.tone === "warning"
                          ? "Atención"
                          : "Info"}
                    </StatusBadge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{a.detail}</p>
                </div>
                <Button variant="outline" size="sm">
                  Revisar
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 rounded-sm">
          <h3 className="mb-1">Accesos rápidos</h3>
          <p className="text-sm text-muted-foreground mb-4">Tareas frecuentes</p>
          <div className="space-y-2">
            {[
              { label: "Crear solicitud", icon: PlusCircle, to: "solicitudes-nueva" as RouteKey },
              { label: "Ejecutar solver", icon: Cpu, to: "solver" as RouteKey },
              { label: "Ver planificación", icon: CalendarRange, to: "planificacion" as RouteKey },
              { label: "Crear ambiente", icon: Building2, to: "ambientes" as RouteKey },
              { label: "Crear excepción", icon: CalendarX2, to: "excepciones" as RouteKey },
            ].map((q) => (
              <button
                key={q.label}
                onClick={() => onNavigate(q.to)}
                className="w-full flex items-center gap-3 p-2.5 border border-border bg-background hover:bg-muted text-left"
              >
                <q.icon className="size-4 text-primary" />
                <span className="text-sm flex-1">{q.label}</span>
                <ArrowRight className="size-3.5 text-muted-foreground" />
              </button>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="size-4" /> Ocupación semanal: 78%
            </div>
            <div className="mt-2 h-2 bg-muted">
              <div className="h-full bg-primary" style={{ width: "78%" }} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
