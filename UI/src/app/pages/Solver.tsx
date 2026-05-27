import { useState } from "react";
import { Cpu, Play, Save, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { PageHeader } from "../components/layout/Shell";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/ui/tabs";
import { StatusBadge } from "../components/common/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";

const ASIGNADAS = [
  { grupo: "SIS-301-A", asignatura: "Programación II", ambiente: "A-101", dia: "Lun", bloque: "08:00–10:00" },
  { grupo: "SIS-301-A", asignatura: "Programación II", ambiente: "A-101", dia: "Mié", bloque: "08:00–10:00" },
  { grupo: "CONT-101", asignatura: "Contabilidad I", ambiente: "A-102", dia: "Lun", bloque: "08:00–11:00" },
  { grupo: "SIS-401", asignatura: "IA", ambiente: "LAB-1", dia: "Mar", bloque: "09:00–11:00" },
];

const RECHAZADAS = [
  { grupo: "SIS-501", asignatura: "Lab. Sistemas Embebidos", motivo: "Faltan equipos", tone: "danger" as const },
  { grupo: "ADM-202", asignatura: "Marketing", motivo: "Capacidad insuficiente", tone: "warning" as const },
  { grupo: "DER-301", asignatura: "Derecho Penal", motivo: "Sin espacio disponible", tone: "danger" as const },
  { grupo: "SIS-202", asignatura: "Estructuras de Datos", motivo: "Conflicto aula/horario", tone: "warning" as const },
];

export function SolverPage() {
  const [mode, setMode] = useState("single");
  const [hasResult, setHasResult] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="Generar planificación"
        description="Asignación automática de aulas con restricciones y prioridades"
      />

      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-4">
        <Card className="p-5 rounded-sm space-y-4">
          <h3>Parámetros</h3>
          <div className="space-y-1.5">
            <Label>Periodo académico</Label>
            <Select defaultValue="2026-I">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2026-I">2026-I (Activo)</SelectItem>
                <SelectItem value="2026-II">2026-II</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Modo</Label>
            <RadioGroup value={mode} onValueChange={setMode}>
              <div className="flex items-center gap-2 border border-border p-2.5">
                <RadioGroupItem value="single" id="r1" />
                <Label htmlFor="r1" className="flex-1 cursor-pointer text-sm">
                  Fecha única
                </Label>
              </div>
              <div className="flex items-center gap-2 border border-border p-2.5">
                <RadioGroupItem value="range" id="r2" />
                <Label htmlFor="r2" className="flex-1 cursor-pointer text-sm">
                  Rango de fechas
                </Label>
              </div>
            </RadioGroup>
          </div>

          {mode === "single" ? (
            <div className="space-y-1.5">
              <Label>Fecha</Label>
              <Input type="date" defaultValue="2026-05-26" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label>Inicio</Label>
                <Input type="date" defaultValue="2026-05-26" />
              </div>
              <div className="space-y-1.5">
                <Label>Fin</Label>
                <Input type="date" defaultValue="2026-06-26" />
              </div>
            </div>
          )}

          <div className="border-t border-border pt-4 space-y-2">
            <div className="text-xs uppercase text-muted-foreground">Restricciones</div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• No solapar aula/horario</li>
              <li>• Capacidad suficiente</li>
              <li>• Equipos requeridos</li>
              <li>• Accesibilidad</li>
              <li>• Dentro del rango de bloques</li>
              <li>• Prioridad por antigüedad</li>
            </ul>
          </div>

          <Button className="w-full gap-2" onClick={() => setHasResult(true)}>
            <Play className="size-4" /> Simular
          </Button>
        </Card>

        <div>
          {!hasResult ? (
            <Card className="p-10 rounded-sm flex flex-col items-center justify-center text-center min-h-[420px]">
              <div className="size-14 bg-muted flex items-center justify-center mb-4">
                <Cpu className="size-7 text-muted-foreground" />
              </div>
              <h3 className="mb-1">Sin resultados aún</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Configure los parámetros a la izquierda y ejecute la simulación. Los
                resultados aparecerán aquí divididos en asignadas y rechazadas.
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <Card className="p-4 rounded-sm">
                  <div className="text-sm text-muted-foreground">Asignadas</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span style={{ fontSize: "1.75rem", fontWeight: 500 }}>
                      {ASIGNADAS.length}
                    </span>
                    <CheckCircle2 className="size-4 text-emerald-600" />
                  </div>
                </Card>
                <Card className="p-4 rounded-sm">
                  <div className="text-sm text-muted-foreground">Rechazadas</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span style={{ fontSize: "1.75rem", fontWeight: 500 }}>
                      {RECHAZADAS.length}
                    </span>
                    <XCircle className="size-4 text-destructive" />
                  </div>
                </Card>
                <Card className="p-4 rounded-sm">
                  <div className="text-sm text-muted-foreground">Tasa de éxito</div>
                  <div className="mt-1" style={{ fontSize: "1.75rem", fontWeight: 500 }}>
                    {Math.round(
                      (ASIGNADAS.length / (ASIGNADAS.length + RECHAZADAS.length)) * 100,
                    )}
                    %
                  </div>
                </Card>
              </div>

              <Card className="rounded-sm">
                <Tabs defaultValue="ok">
                  <div className="px-4 pt-3 border-b border-border">
                    <TabsList>
                      <TabsTrigger value="ok">Asignadas ({ASIGNADAS.length})</TabsTrigger>
                      <TabsTrigger value="ko">Rechazadas ({RECHAZADAS.length})</TabsTrigger>
                    </TabsList>
                  </div>
                  <TabsContent value="ok" className="m-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Grupo</TableHead>
                          <TableHead>Asignatura</TableHead>
                          <TableHead>Ambiente</TableHead>
                          <TableHead>Día</TableHead>
                          <TableHead>Bloque</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ASIGNADAS.map((a, i) => (
                          <TableRow key={i}>
                            <TableCell>{a.grupo}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {a.asignatura}
                            </TableCell>
                            <TableCell>{a.ambiente}</TableCell>
                            <TableCell>{a.dia}</TableCell>
                            <TableCell>{a.bloque}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                  <TabsContent value="ko" className="m-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Grupo</TableHead>
                          <TableHead>Asignatura</TableHead>
                          <TableHead>Motivo</TableHead>
                          <TableHead className="text-right">Acción</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {RECHAZADAS.map((r, i) => (
                          <TableRow key={i}>
                            <TableCell>{r.grupo}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {r.asignatura}
                            </TableCell>
                            <TableCell>
                              <StatusBadge tone={r.tone}>{r.motivo}</StatusBadge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                Reasignar manual
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                </Tabs>
              </Card>

              <div className="flex items-center justify-between p-4 border border-border bg-amber-50/60">
                <div className="flex items-start gap-2">
                  <AlertCircle className="size-4 text-amber-700 mt-0.5" />
                  <div className="text-sm">
                    <div>Resultado en modo simulación</div>
                    <div className="text-muted-foreground">
                      Persistir guardará {ASIGNADAS.length} reservas. Las rechazadas no se
                      crearán.
                    </div>
                  </div>
                </div>
                <Button className="gap-2" onClick={() => setConfirmOpen(true)}>
                  <Save className="size-4" /> Guardar resultado
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="rounded-sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Persistir resultado del solver</AlertDialogTitle>
            <AlertDialogDescription>
              Se crearán <strong>{ASIGNADAS.length} reservas</strong> en el periodo
              seleccionado. Esta acción es irreversible. ¿Desea continuar?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction>Sí, persistir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
