import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Send,
  ChevronLeft,
} from "lucide-react";
import { PageHeader } from "../components/layout/Shell";
import type { RouteKey } from "../components/layout/Shell";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { StatusBadge } from "../components/common/StatusBadge";
import { cn } from "../components/ui/utils";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

const SOLICITUDES = [
  {
    id: "SOL-2026-0142",
    coordinador: "Dra. M. Ríos",
    carrera: "Ing. de Sistemas",
    periodo: "2026-I",
    items: 8,
    fecha: "22/05/2026",
    estado: "pendiente" as const,
  },
  {
    id: "SOL-2026-0141",
    coordinador: "Lic. J. Pérez",
    carrera: "Contabilidad",
    periodo: "2026-I",
    items: 5,
    fecha: "22/05/2026",
    estado: "en_proceso" as const,
  },
  {
    id: "SOL-2026-0140",
    coordinador: "Dra. M. Ríos",
    carrera: "Ing. de Sistemas",
    periodo: "2026-I",
    items: 12,
    fecha: "20/05/2026",
    estado: "procesada" as const,
  },
  {
    id: "SOL-2026-0139",
    coordinador: "Mg. C. Vega",
    carrera: "Derecho",
    periodo: "2026-I",
    items: 4,
    fecha: "18/05/2026",
    estado: "procesada" as const,
  },
];

const ESTADO_META = {
  pendiente: { label: "Pendiente", tone: "warning" as const },
  en_proceso: { label: "En proceso", tone: "info" as const },
  procesada: { label: "Procesada", tone: "success" as const },
};

export function SolicitudesListPage({
  onNavigate,
}: {
  onNavigate: (r: RouteKey) => void;
}) {
  const [selected, setSelected] = useState<typeof SOLICITUDES[0] | null>(null);

  return (
    <div>
      <PageHeader
        title="Solicitudes"
        description="Pedidos de espacios académicos enviados por coordinaciones"
        actions={
          <Button onClick={() => onNavigate("solicitudes-nueva")} className="gap-2">
            <Plus className="size-4" /> Nueva solicitud
          </Button>
        }
      />

      <Card className="rounded-sm">
        <div className="p-4 border-b border-border flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="size-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar por ID, coordinador o carrera…" className="pl-8" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="en_proceso">En proceso</SelectItem>
              <SelectItem value="procesada">Procesada</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="2026-I">
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2026-I">2026-I</SelectItem>
              <SelectItem value="2025-II">2025-II</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Filter className="size-4" /> Más filtros
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Coordinador</TableHead>
              <TableHead>Carrera</TableHead>
              <TableHead>Periodo</TableHead>
              <TableHead className="text-right">Items</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {SOLICITUDES.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-medium">{s.id}</TableCell>
                <TableCell>{s.coordinador}</TableCell>
                <TableCell className="text-muted-foreground">{s.carrera}</TableCell>
                <TableCell>{s.periodo}</TableCell>
                <TableCell className="text-right">{s.items}</TableCell>
                <TableCell className="text-muted-foreground">{s.fecha}</TableCell>
                <TableCell>
                  <StatusBadge tone={ESTADO_META[s.estado].tone}>
                    {ESTADO_META[s.estado].label}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => setSelected(s)}>
                      <Eye className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive">
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="p-3 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>Mostrando 4 de 24 solicitudes</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Anterior
            </Button>
            <Button variant="outline" size="sm">
              Siguiente
            </Button>
          </div>
        </div>
      </Card>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="sm:max-w-2xl rounded-sm">
          <DialogHeader>
            <DialogTitle>Detalle de solicitud {selected?.id}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Field label="Coordinador" value={selected.coordinador} />
                <Field label="Carrera" value={selected.carrera} />
                <Field label="Periodo" value={selected.periodo} />
                <Field label="Fecha" value={selected.fecha} />
                <Field
                  label="Estado"
                  value={
                    <StatusBadge tone={ESTADO_META[selected.estado].tone}>
                      {ESTADO_META[selected.estado].label}
                    </StatusBadge>
                  }
                />
                <Field label="Items" value={`${selected.items} clases`} />
              </div>
              <div>
                <div className="text-sm mb-2">Items de la solicitud</div>
                <div className="border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Grupo</TableHead>
                        <TableHead>Días</TableHead>
                        <TableHead>Bloque inicio</TableHead>
                        <TableHead>Duración</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>SIS-301-A</TableCell>
                        <TableCell>Lun, Mié</TableCell>
                        <TableCell>08:00</TableCell>
                        <TableCell>2 bloques</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>SIS-301-B</TableCell>
                        <TableCell>Mar, Jue</TableCell>
                        <TableCell>10:00</TableCell>
                        <TableCell>2 bloques</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline">Cambiar estado</Button>
            <Button className="gap-2">
              <Send className="size-4" /> Enviar a planificación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground uppercase tracking-wide">{label}</div>
      <div className="mt-0.5">{value}</div>
    </div>
  );
}

/* ---------------- Wizard: nueva solicitud ---------------- */

const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] as const;
const BLOQUES = [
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
  "20:00",
];

type Item = {
  id: string;
  grupo: string;
  asignatura: string;
  dia: number; // 0..5
  bloqueInicio: number; // index in BLOQUES
  duracion: number; // number of blocks
  numGrupos: number;
  observaciones: string;
  color: string;
};

const COLORS = [
  "bg-sky-100 border-sky-400 text-sky-900",
  "bg-emerald-100 border-emerald-400 text-emerald-900",
  "bg-amber-100 border-amber-400 text-amber-900",
  "bg-violet-100 border-violet-400 text-violet-900",
  "bg-rose-100 border-rose-400 text-rose-900",
  "bg-cyan-100 border-cyan-400 text-cyan-900",
];

export function SolicitudWizardPage({
  onNavigate,
}: {
  onNavigate: (r: RouteKey) => void;
}) {
  const [step, setStep] = useState(0);
  const [coordinador, setCoordinador] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [items, setItems] = useState<Item[]>([
    {
      id: "1",
      grupo: "SIS-301-A",
      asignatura: "Programación II",
      dia: 0,
      bloqueInicio: 1,
      duracion: 2,
      numGrupos: 1,
      observaciones: "",
      color: COLORS[0],
    },
    {
      id: "2",
      grupo: "SIS-301-A",
      asignatura: "Programación II",
      dia: 2,
      bloqueInicio: 1,
      duracion: 2,
      numGrupos: 1,
      observaciones: "",
      color: COLORS[0],
    },
  ]);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [showItemDialog, setShowItemDialog] = useState(false);

  function openNewItem(dia?: number, bloque?: number) {
    setEditingItem({
      id: String(Date.now()),
      grupo: "",
      asignatura: "",
      dia: dia ?? 0,
      bloqueInicio: bloque ?? 0,
      duracion: 2,
      numGrupos: 1,
      observaciones: "",
      color: COLORS[items.length % COLORS.length],
    });
    setShowItemDialog(true);
  }

  function saveItem() {
    if (!editingItem) return;
    setItems((prev) => {
      const exists = prev.find((p) => p.id === editingItem.id);
      if (exists) return prev.map((p) => (p.id === editingItem.id ? editingItem : p));
      return [...prev, editingItem];
    });
    setShowItemDialog(false);
    setEditingItem(null);
  }

  function removeItem(id: string) {
    setItems((p) => p.filter((x) => x.id !== id));
  }

  return (
    <div>
      <div className="mb-2">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 -ml-2"
          onClick={() => onNavigate("solicitudes-list")}
        >
          <ChevronLeft className="size-4" /> Volver a solicitudes
        </Button>
      </div>
      <PageHeader
        title="Nueva solicitud"
        description="Asigne clases al horario semanal del periodo"
      />

      <Stepper step={step} />

      {step === 0 && (
        <Card className="p-6 rounded-sm max-w-2xl">
          <h3 className="mb-4">Datos generales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Coordinador</Label>
              <Select value={coordinador} onValueChange={setCoordinador}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar coordinador" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rios">Dra. M. Ríos · Sistemas</SelectItem>
                  <SelectItem value="perez">Lic. J. Pérez · Contabilidad</SelectItem>
                  <SelectItem value="vega">Mg. C. Vega · Derecho</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Periodo académico</Label>
              <Select value={periodo} onValueChange={setPeriodo}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar periodo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026-I">2026-I (Activo)</SelectItem>
                  <SelectItem value="2026-II">2026-II</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <Label>Observaciones generales</Label>
              <Textarea
                placeholder="Notas para el equipo de planificación…"
                rows={3}
              />
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <Button onClick={() => setStep(1)} className="gap-2">
              Siguiente <ArrowRight className="size-4" />
            </Button>
          </div>
        </Card>
      )}

      {step === 1 && (
        <div>
          <Card className="p-5 rounded-sm mb-4">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div>
                <h3>Horario semanal</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Haga clic en una celda para añadir una clase, o use el botón. Cada item
                  representa una clase del grupo en un día y bloque específico.
                </p>
              </div>
              <Button className="gap-2" onClick={() => openNewItem()}>
                <Plus className="size-4" /> Añadir item
              </Button>
            </div>
            <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
              <span>{items.length} items · {new Set(items.map((i) => i.grupo)).size} grupos</span>
            </div>
          </Card>

          <Card className="rounded-sm overflow-hidden">
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                <div className="grid grid-cols-[80px_repeat(6,1fr)] border-b border-border bg-muted/50">
                  <div className="p-2 text-xs text-muted-foreground uppercase">Hora</div>
                  {DIAS.map((d) => (
                    <div
                      key={d}
                      className="p-2 text-xs uppercase border-l border-border text-center"
                    >
                      {d}
                    </div>
                  ))}
                </div>
                {BLOQUES.slice(0, -1).map((hora, bIdx) => (
                  <div
                    key={bIdx}
                    className="grid grid-cols-[80px_repeat(6,1fr)] border-b border-border last:border-b-0"
                    style={{ minHeight: 56 }}
                  >
                    <div className="p-2 text-xs text-muted-foreground bg-muted/30">
                      {hora}
                    </div>
                    {DIAS.map((_, dIdx) => {
                      const cellItems = items.filter(
                        (it) => it.dia === dIdx && it.bloqueInicio === bIdx,
                      );
                      const occupied = items.some(
                        (it) =>
                          it.dia === dIdx &&
                          bIdx >= it.bloqueInicio &&
                          bIdx < it.bloqueInicio + it.duracion,
                      );
                      return (
                        <div
                          key={dIdx}
                          className={cn(
                            "border-l border-border relative group cursor-pointer",
                            !occupied && "hover:bg-accent/40",
                          )}
                          onClick={() => !occupied && openNewItem(dIdx, bIdx)}
                        >
                          {cellItems.map((it) => (
                            <button
                              key={it.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingItem(it);
                                setShowItemDialog(true);
                              }}
                              className={cn(
                                "absolute left-1 right-1 top-1 border-l-4 p-2 text-left text-xs leading-tight overflow-hidden",
                                it.color,
                              )}
                              style={{
                                height: `calc(${it.duracion * 56}px - 8px)`,
                              }}
                            >
                              <div className="font-medium">{it.grupo}</div>
                              <div className="opacity-80 truncate">{it.asignatura}</div>
                              <div className="opacity-60 mt-1">
                                {BLOQUES[it.bloqueInicio]} – {BLOQUES[it.bloqueInicio + it.duracion]}
                              </div>
                            </button>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setStep(0)} className="gap-2">
              <ArrowLeft className="size-4" /> Atrás
            </Button>
            <Button onClick={() => setStep(2)} className="gap-2" disabled={!items.length}>
              Revisar <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <Card className="p-6 rounded-sm">
          <h3 className="mb-1">Revisión</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Verifique los datos antes de enviar la solicitud al equipo de planificación.
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm mb-5">
            <Field label="Coordinador" value={coordinador || "—"} />
            <Field label="Periodo" value={periodo || "—"} />
            <Field label="Items" value={`${items.length} clases`} />
            <Field label="Grupos distintos" value={new Set(items.map((i) => i.grupo)).size} />
          </div>

          <div className="border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Grupo</TableHead>
                  <TableHead>Asignatura</TableHead>
                  <TableHead>Día</TableHead>
                  <TableHead>Bloque</TableHead>
                  <TableHead>Duración</TableHead>
                  <TableHead className="text-right">Quitar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((it) => (
                  <TableRow key={it.id}>
                    <TableCell>{it.grupo}</TableCell>
                    <TableCell className="text-muted-foreground">{it.asignatura}</TableCell>
                    <TableCell>{DIAS[it.dia]}</TableCell>
                    <TableCell>{BLOQUES[it.bloqueInicio]}</TableCell>
                    <TableCell>{it.duracion} bloques</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(it.id)}
                      >
                        <X className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setStep(1)} className="gap-2">
              <ArrowLeft className="size-4" /> Atrás
            </Button>
            <div className="flex gap-2">
              <Button variant="outline">Guardar borrador</Button>
              <Button
                className="gap-2"
                onClick={() => onNavigate("solicitudes-list")}
              >
                <Check className="size-4" /> Enviar solicitud
              </Button>
            </div>
          </div>
        </Card>
      )}

      <Dialog open={showItemDialog} onOpenChange={setShowItemDialog}>
        <DialogContent className="rounded-sm">
          <DialogHeader>
            <DialogTitle>
              {items.find((i) => i.id === editingItem?.id) ? "Editar" : "Nuevo"} item
            </DialogTitle>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Grupo</Label>
                  <Input
                    value={editingItem.grupo}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, grupo: e.target.value })
                    }
                    placeholder="Ej: SIS-301-A"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Asignatura</Label>
                  <Input
                    value={editingItem.asignatura}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, asignatura: e.target.value })
                    }
                    placeholder="Ej: Programación II"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Día</Label>
                  <Select
                    value={String(editingItem.dia)}
                    onValueChange={(v) =>
                      setEditingItem({ ...editingItem, dia: Number(v) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DIAS.map((d, i) => (
                        <SelectItem key={d} value={String(i)}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Bloque inicio</Label>
                  <Select
                    value={String(editingItem.bloqueInicio)}
                    onValueChange={(v) =>
                      setEditingItem({ ...editingItem, bloqueInicio: Number(v) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BLOQUES.slice(0, -1).map((b, i) => (
                        <SelectItem key={b} value={String(i)}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Duración (bloques)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={6}
                    value={editingItem.duracion}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        duracion: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Nº de grupos</Label>
                  <Input
                    type="number"
                    min={1}
                    value={editingItem.numGrupos}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        numGrupos: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Observaciones</Label>
                <Textarea
                  rows={2}
                  value={editingItem.observaciones}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, observaciones: e.target.value })
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter>
            {editingItem && items.find((i) => i.id === editingItem.id) && (
              <Button
                variant="outline"
                className="mr-auto text-destructive"
                onClick={() => {
                  removeItem(editingItem.id);
                  setShowItemDialog(false);
                }}
              >
                Quitar
              </Button>
            )}
            <Button variant="outline" onClick={() => setShowItemDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={saveItem}>Guardar item</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  const steps = ["Datos generales", "Horario semanal", "Revisión"];
  return (
    <div className="flex items-center gap-2 mb-6">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div
            className={cn(
              "size-7 flex items-center justify-center text-sm border",
              i < step
                ? "bg-primary text-primary-foreground border-primary"
                : i === step
                  ? "bg-background text-primary border-primary"
                  : "bg-background text-muted-foreground border-border",
            )}
          >
            {i < step ? <Check className="size-4" /> : i + 1}
          </div>
          <span
            className={cn(
              "text-sm",
              i === step ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {s}
          </span>
          {i < steps.length - 1 && <div className="w-12 h-px bg-border ml-2" />}
        </div>
      ))}
    </div>
  );
}
