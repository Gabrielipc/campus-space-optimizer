import { useState } from "react";
import { Plus, CalendarX2, ArrowRight } from "lucide-react";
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
import { StatusBadge } from "../components/common/StatusBadge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";

const EXCEPCIONES = [
  {
    id: 1,
    fecha: "27/05/2026",
    plantilla: "SIS-301-A · Lun 08:00",
    tipo: "modificacion" as const,
    cambio: "Cambia a A-202",
  },
  {
    id: 2,
    fecha: "28/05/2026",
    plantilla: "CONT-101 · Mar 08:00",
    tipo: "anulacion" as const,
    cambio: "Clase cancelada",
  },
  {
    id: 3,
    fecha: "29/05/2026",
    plantilla: "SIS-401 · Mié 09:00",
    tipo: "modificacion" as const,
    cambio: "Cambia a 11:00",
  },
  {
    id: 4,
    fecha: "30/05/2026",
    plantilla: "DER-101 · Jue 14:00",
    tipo: "anulacion" as const,
    cambio: "Día festivo",
  },
];

export function ExcepcionesPage() {
  const [tipo, setTipo] = useState("anulacion");
  const [open, setOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="Excepciones de reserva"
        description="Anulaciones y modificaciones puntuales sobre las plantillas"
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" /> Nueva excepción
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-sm sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Crear excepción</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Plantilla base</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar reserva" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">SIS-301-A · Lun 08:00 · A-101</SelectItem>
                      <SelectItem value="2">CONT-101 · Mar 08:00 · A-102</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Fecha específica</Label>
                  <Input type="date" defaultValue="2026-05-27" />
                </div>
                <div className="space-y-1.5">
                  <Label>Tipo</Label>
                  <RadioGroup value={tipo} onValueChange={setTipo}>
                    <div className="flex items-center gap-2 border border-border p-2.5">
                      <RadioGroupItem value="anulacion" id="t1" />
                      <Label htmlFor="t1" className="flex-1 cursor-pointer text-sm">
                        Anulación · la clase no se dictará
                      </Label>
                    </div>
                    <div className="flex items-center gap-2 border border-border p-2.5">
                      <RadioGroupItem value="modificacion" id="t2" />
                      <Label htmlFor="t2" className="flex-1 cursor-pointer text-sm">
                        Modificación · cambio de aula u horario
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                {tipo === "modificacion" && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label>Nuevo ambiente</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="(sin cambio)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A-202">A-202</SelectItem>
                          <SelectItem value="B-101">B-101</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Nuevo bloque</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="(sin cambio)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10:00">10:00</SelectItem>
                          <SelectItem value="14:00">14:00</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
                <div className="border border-border bg-muted/40 p-3 text-sm flex items-start gap-2">
                  <CalendarX2 className="size-4 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="text-foreground">Impacto</div>
                    <div className="text-muted-foreground">
                      {tipo === "anulacion"
                        ? "Esta clase se cancela en la fecha seleccionada."
                        : "Esta clase cambia de aula u horario en esa fecha."}
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setOpen(false)}>Crear excepción</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card className="rounded-sm divide-y divide-border">
        {EXCEPCIONES.map((e) => (
          <div
            key={e.id}
            className="p-4 flex items-center gap-4 hover:bg-muted/40 cursor-pointer"
          >
            <div className="border border-border bg-background text-center w-14 p-1">
              <div className="text-xs text-muted-foreground uppercase">
                {e.fecha.slice(3, 5) === "05" ? "MAY" : "JUN"}
              </div>
              <div style={{ fontSize: "1.25rem", fontWeight: 500 }}>
                {e.fecha.slice(0, 2)}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span>{e.plantilla}</span>
                <StatusBadge tone={e.tipo === "anulacion" ? "danger" : "warning"}>
                  {e.tipo === "anulacion" ? "Anulación" : "Modificación"}
                </StatusBadge>
              </div>
              <div className="text-sm text-muted-foreground mt-0.5">{e.cambio}</div>
            </div>
            <ArrowRight className="size-4 text-muted-foreground" />
          </div>
        ))}
      </Card>
    </div>
  );
}
