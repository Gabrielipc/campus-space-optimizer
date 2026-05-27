import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Building2,
  User,
  BookOpen,
  AlertCircle,
  Download,
} from "lucide-react";
import { PageHeader } from "../components/layout/Shell";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { StatusBadge } from "../components/common/StatusBadge";
import { cn } from "../components/ui/utils";

const AMBIENTES = ["A-101", "A-102", "A-201", "A-202", "B-101", "B-201", "LAB-1", "LAB-2"];
const HORAS = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

type Reserva = {
  ambiente: string;
  hora: number;
  duracion: number;
  grupo: string;
  asignatura: string;
  profesor: string;
  excepcion?: "modificada" | "anulada";
};

function makeReservas(): Reserva[] {
  return [
    { ambiente: "A-101", hora: 1, duracion: 2, grupo: "SIS-301-A", asignatura: "Programación II", profesor: "Dr. R. Mora" },
    { ambiente: "A-101", hora: 4, duracion: 2, grupo: "SIS-201-A", asignatura: "Bases de Datos", profesor: "Mg. L. Salas" },
    { ambiente: "A-102", hora: 1, duracion: 3, grupo: "CONT-101", asignatura: "Contabilidad I", profesor: "Lic. J. Pérez" },
    { ambiente: "A-102", hora: 6, duracion: 2, grupo: "CONT-201", asignatura: "Auditoría", profesor: "Mg. S. Núñez", excepcion: "modificada" },
    { ambiente: "A-201", hora: 2, duracion: 2, grupo: "SIS-401", asignatura: "IA", profesor: "Dra. M. Ríos" },
    { ambiente: "A-202", hora: 0, duracion: 2, grupo: "DER-101", asignatura: "Derecho Civil", profesor: "Mg. C. Vega" },
    { ambiente: "B-101", hora: 3, duracion: 2, grupo: "ADM-202", asignatura: "Marketing", profesor: "Lic. T. Ortega" },
    { ambiente: "B-201", hora: 5, duracion: 2, grupo: "ADM-301", asignatura: "Finanzas", profesor: "Dr. F. Castillo", excepcion: "anulada" },
    { ambiente: "LAB-1", hora: 1, duracion: 3, grupo: "SIS-302", asignatura: "Lab. Redes", profesor: "Ing. P. Solano" },
    { ambiente: "LAB-2", hora: 7, duracion: 2, grupo: "SIS-501", asignatura: "Lab. IA", profesor: "Dra. M. Ríos" },
  ];
}

export function PlanificacionPage() {
  const today = new Date(2026, 4, 26);
  const [view, setView] = useState<"mes" | "dia">("mes");
  const [cursor, setCursor] = useState(new Date(today));
  const [selectedDay, setSelectedDay] = useState<Date>(today);

  return (
    <div>
      <PageHeader
        title="Planificación"
        description="Asignación real de aulas, con excepciones aplicadas"
        actions={
          <>
            <Button variant="outline" className="gap-2">
              <Download className="size-4" /> Exportar
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Select defaultValue="2026-I">
          <SelectTrigger className="w-40 bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2026-I">Periodo 2026-I</SelectItem>
            <SelectItem value="2025-II">Periodo 2025-II</SelectItem>
          </SelectContent>
        </Select>
        <div className="inline-flex border border-border bg-background">
          <button
            onClick={() => setView("mes")}
            className={cn(
              "px-3 py-1.5 text-sm",
              view === "mes" ? "bg-primary text-primary-foreground" : "",
            )}
          >
            Mes
          </button>
          <button
            onClick={() => setView("dia")}
            className={cn(
              "px-3 py-1.5 text-sm border-l border-border",
              view === "dia" ? "bg-primary text-primary-foreground" : "",
            )}
          >
            Día
          </button>
        </div>
        <div className="flex-1" />
        <div className="text-sm text-muted-foreground">
          Día seleccionado:{" "}
          <span className="text-foreground">
            {selectedDay.toLocaleDateString("es", {
              weekday: "long",
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      {view === "mes" ? (
        <MonthCalendar
          cursor={cursor}
          setCursor={setCursor}
          selectedDay={selectedDay}
          onSelectDay={(d) => {
            setSelectedDay(d);
            setView("dia");
          }}
        />
      ) : (
        <DayDetail day={selectedDay} onBack={() => setView("mes")} />
      )}
    </div>
  );
}

function MonthCalendar({
  cursor,
  setCursor,
  selectedDay,
  onSelectDay,
}: {
  cursor: Date;
  setCursor: (d: Date) => void;
  selectedDay: Date;
  onSelectDay: (d: Date) => void;
}) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const startWeekday = (first.getDay() + 6) % 7; // Monday-start
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid: (Date | null)[] = [];
  for (let i = 0; i < startWeekday; i++) grid.push(null);
  for (let d = 1; d <= daysInMonth; d++) grid.push(new Date(year, month, d));
  while (grid.length % 7) grid.push(null);

  const monthName = cursor.toLocaleDateString("es", {
    month: "long",
    year: "numeric",
  });

  // mock load per day
  function loadFor(d: Date) {
    const s = (d.getDate() * 7) % 11;
    return 40 + s * 5;
  }

  return (
    <Card className="rounded-sm overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCursor(new Date(year, month - 1, 1))}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCursor(new Date(year, month + 1, 1))}
          >
            <ChevronRight className="size-4" />
          </Button>
          <h3 className="ml-2 capitalize">{monthName}</h3>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <Legend color="bg-primary/15" label="Día con clases" />
          <Legend color="bg-amber-100 border border-amber-300" label="Con excepciones" />
          <Legend color="bg-muted" label="Sin actividad" />
        </div>
      </div>
      <div className="grid grid-cols-7 border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
        {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
          <div key={d} className="p-2 text-center border-r border-border last:border-r-0">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {grid.map((d, i) => {
          if (!d)
            return (
              <div
                key={i}
                className="min-h-[100px] border-r border-b border-border bg-muted/20"
              />
            );
          const isSelected =
            d.toDateString() === selectedDay.toDateString();
          const load = loadFor(d);
          const hasException = d.getDate() % 7 === 0;
          const isToday = d.toDateString() === new Date(2026, 4, 26).toDateString();
          return (
            <button
              key={i}
              onClick={() => onSelectDay(d)}
              className={cn(
                "min-h-[100px] border-r border-b border-border last:border-r-0 p-2 text-left hover:bg-accent/40 relative",
                isSelected && "bg-accent",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "text-sm",
                    isToday &&
                      "bg-primary text-primary-foreground size-6 inline-flex items-center justify-center",
                  )}
                >
                  {d.getDate()}
                </span>
                {hasException && (
                  <span className="size-1.5 bg-amber-500" />
                )}
              </div>
              <div className="mt-2 space-y-1">
                <div
                  className="h-1 bg-primary/30"
                  style={{ width: `${Math.min(100, load)}%` }}
                />
                <div className="text-xs text-muted-foreground">{load} reservas</div>
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={cn("size-3 inline-block", color)} />
      <span>{label}</span>
    </div>
  );
}

function DayDetail({ day, onBack }: { day: Date; onBack: () => void }) {
  const reservas = useMemo(() => makeReservas(), []);
  const [filterAmb, setFilterAmb] = useState("");
  const [now] = useState({ hora: 4 });
  const [selected, setSelected] = useState<Reserva | null>(reservas[0]);

  const ambientes = AMBIENTES.filter(
    (a) => !filterAmb || a.toLowerCase().includes(filterAmb.toLowerCase()),
  );

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-1 -ml-2">
          <ChevronLeft className="size-4" /> Volver al mes
        </Button>
      </div>

      <Card className="p-3 rounded-sm mb-4 flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search className="size-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Filtrar ambiente…"
            value={filterAmb}
            onChange={(e) => setFilterAmb(e.target.value)}
            className="pl-8 w-56"
          />
        </div>
        <div className="text-sm text-muted-foreground ml-2">
          {reservas.length} reservas · {reservas.filter((r) => r.excepcion).length} con
          excepción
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
        <Card className="rounded-sm overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div
                className="grid border-b border-border bg-muted/40"
                style={{
                  gridTemplateColumns: `100px repeat(${ambientes.length}, minmax(110px,1fr))`,
                }}
              >
                <div className="p-2 text-xs uppercase text-muted-foreground">Hora</div>
                {ambientes.map((a) => (
                  <div
                    key={a}
                    className="p-2 text-xs uppercase border-l border-border text-center"
                  >
                    {a}
                  </div>
                ))}
              </div>
              {HORAS.map((h, hi) => (
                <div
                  key={hi}
                  className="grid border-b border-border last:border-b-0"
                  style={{
                    gridTemplateColumns: `100px repeat(${ambientes.length}, minmax(110px,1fr))`,
                    minHeight: 52,
                  }}
                >
                  <div
                    className={cn(
                      "p-2 text-xs bg-muted/30 border-r border-border",
                      hi === now.hora && "bg-primary/10 text-primary",
                    )}
                  >
                    {h}
                    {hi === now.hora && (
                      <div className="text-[10px] uppercase mt-0.5">ahora</div>
                    )}
                  </div>
                  {ambientes.map((a) => {
                    const r = reservas.find(
                      (x) => x.ambiente === a && x.hora === hi,
                    );
                    const occupied = reservas.find(
                      (x) =>
                        x.ambiente === a &&
                        hi >= x.hora &&
                        hi < x.hora + x.duracion,
                    );
                    if (r) {
                      const tone =
                        r.excepcion === "anulada"
                          ? "bg-red-50 border-red-300 text-red-900"
                          : r.excepcion === "modificada"
                            ? "bg-amber-50 border-amber-300 text-amber-900"
                            : "bg-sky-50 border-sky-300 text-sky-900";
                      return (
                        <button
                          key={a}
                          onClick={() => setSelected(r)}
                          className={cn(
                            "border-l border-border relative cursor-pointer text-left",
                          )}
                        >
                          <div
                            className={cn(
                              "absolute inset-x-1 top-1 border-l-4 p-1.5 text-xs leading-tight overflow-hidden",
                              tone,
                              selected === r && "ring-2 ring-primary",
                            )}
                            style={{ height: `calc(${r.duracion * 52}px - 8px)` }}
                          >
                            <div className="font-medium truncate">{r.grupo}</div>
                            <div className="opacity-80 truncate">{r.asignatura}</div>
                          </div>
                        </button>
                      );
                    }
                    return (
                      <div
                        key={a}
                        className={cn(
                          "border-l border-border",
                          occupied ? "" : "hover:bg-accent/30",
                        )}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-4 rounded-sm">
            <div className="text-xs uppercase text-muted-foreground mb-2">
              Detalle de reserva
            </div>
            {selected ? (
              <div className="space-y-3 text-sm">
                <div>
                  <div className="flex items-center gap-2">
                    <h3>{selected.grupo}</h3>
                    {selected.excepcion === "modificada" && (
                      <StatusBadge tone="warning">Modificada</StatusBadge>
                    )}
                    {selected.excepcion === "anulada" && (
                      <StatusBadge tone="danger">Anulada</StatusBadge>
                    )}
                  </div>
                </div>
                <DetailRow icon={BookOpen} label="Asignatura" value={selected.asignatura} />
                <DetailRow icon={Building2} label="Ambiente" value={selected.ambiente} />
                <DetailRow icon={User} label="Profesor" value={selected.profesor} />
                <DetailRow
                  label="Horario"
                  value={`${HORAS[selected.hora]} – ${HORAS[selected.hora + selected.duracion]}`}
                />
                {selected.excepcion && (
                  <div className="flex items-start gap-2 p-2 border border-amber-200 bg-amber-50 text-amber-900 text-xs">
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <div>
                      Esta reserva tiene una excepción aplicada para esta fecha.
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                Seleccione una reserva del horario para ver el detalle.
              </div>
            )}
          </Card>

          <Card className="p-4 rounded-sm">
            <div className="text-xs uppercase text-muted-foreground mb-2">
              ¿Qué hay ahora?
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Consulta rápida por ambiente
            </p>
            <Select defaultValue="A-101">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AMBIENTES.map((a) => (
                  <SelectItem key={a} value={a}>
                    {a}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="mt-3 p-2 border border-border bg-muted/30 text-sm">
              <div className="text-xs text-muted-foreground">
                Ahora · {HORAS[now.hora]}
              </div>
              <div className="mt-0.5">SIS-201-A · Bases de Datos</div>
              <div className="text-xs text-muted-foreground">Mg. L. Salas</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon?: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      {Icon && <Icon className="size-4 text-muted-foreground mt-0.5" />}
      <div className="flex-1">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div>{value}</div>
      </div>
    </div>
  );
}
