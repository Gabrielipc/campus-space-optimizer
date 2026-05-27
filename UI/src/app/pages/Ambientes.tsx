import { useState } from "react";
import { Plus, Search, Pencil, Trash2, Building2, Accessibility } from "lucide-react";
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
import { Checkbox } from "../components/ui/checkbox";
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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";

const AMBIENTES = [
  {
    codigo: "A-101",
    tipo: "Aula",
    capacidad: 40,
    accesible: true,
    estado: "ACTIVO",
    equipos: ["Proyector", "Pizarra digital"],
  },
  {
    codigo: "A-102",
    tipo: "Aula",
    capacidad: 36,
    accesible: false,
    estado: "ACTIVO",
    equipos: ["Proyector"],
  },
  {
    codigo: "A-201",
    tipo: "Aula",
    capacidad: 50,
    accesible: true,
    estado: "ACTIVO",
    equipos: ["Proyector", "Audio"],
  },
  {
    codigo: "B-103",
    tipo: "Aula",
    capacidad: 30,
    accesible: false,
    estado: "INACTIVO",
    equipos: [],
  },
  {
    codigo: "LAB-1",
    tipo: "Laboratorio",
    capacidad: 24,
    accesible: true,
    estado: "ACTIVO",
    equipos: ["PCs", "Proyector", "Red"],
  },
  {
    codigo: "LAB-2",
    tipo: "Laboratorio",
    capacidad: 20,
    accesible: true,
    estado: "ACTIVO",
    equipos: ["PCs", "Servidor"],
  },
];

export function AmbientesPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="Ambientes"
        description="Inventario de aulas y laboratorios disponibles"
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" /> Nuevo ambiente
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-sm sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Nuevo ambiente</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Código</Label>
                    <Input placeholder="Ej: A-301" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Tipo</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aula">Aula</SelectItem>
                        <SelectItem value="lab">Laboratorio</SelectItem>
                        <SelectItem value="aud">Auditorio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Capacidad</Label>
                    <Input type="number" placeholder="40" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Estado</Label>
                    <Select defaultValue="ACTIVO">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ACTIVO">Activo</SelectItem>
                        <SelectItem value="INACTIVO">Inactivo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="acc" />
                  <Label htmlFor="acc" className="cursor-pointer text-sm">
                    Accesible para personas con movilidad reducida
                  </Label>
                </div>
                <div className="space-y-1.5">
                  <Label>Equipos</Label>
                  <div className="grid grid-cols-2 gap-2 border border-border p-3">
                    {["Proyector", "Pizarra digital", "PCs", "Audio", "Red", "Servidor"].map(
                      (e) => (
                        <div key={e} className="flex items-center gap-2">
                          <Checkbox id={`eq-${e}`} />
                          <Label htmlFor={`eq-${e}`} className="text-sm cursor-pointer">
                            {e}
                          </Label>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setOpen(false)}>Crear ambiente</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card className="rounded-sm">
        <div className="p-4 border-b border-border flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="size-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar por código…" className="pl-8" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tipos</SelectItem>
              <SelectItem value="aula">Aula</SelectItem>
              <SelectItem value="lab">Laboratorio</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos estados</SelectItem>
              <SelectItem value="act">Activos</SelectItem>
              <SelectItem value="inac">Inactivos</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Cualquier equipo</SelectItem>
              <SelectItem value="proy">Con proyector</SelectItem>
              <SelectItem value="pcs">Con PCs</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Checkbox id="acc-filter" />
            <Label htmlFor="acc-filter" className="text-sm cursor-pointer">
              Solo accesibles
            </Label>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead className="text-right">Capacidad</TableHead>
              <TableHead>Accesible</TableHead>
              <TableHead>Equipos</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {AMBIENTES.map((a) => (
              <TableRow key={a.codigo}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="size-7 bg-muted text-muted-foreground flex items-center justify-center">
                      <Building2 className="size-3.5" />
                    </div>
                    <span>{a.codigo}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{a.tipo}</TableCell>
                <TableCell className="text-right">{a.capacidad}</TableCell>
                <TableCell>
                  {a.accesible ? (
                    <span className="inline-flex items-center gap-1 text-sm text-emerald-700">
                      <Accessibility className="size-3.5" /> Sí
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground">No</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {a.equipos.length === 0 ? (
                      <span className="text-xs text-muted-foreground">—</span>
                    ) : (
                      a.equipos.map((e) => (
                        <StatusBadge key={e} tone="neutral">
                          {e}
                        </StatusBadge>
                      ))
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={a.estado === "ACTIVO" ? "success" : "danger"}>
                    {a.estado}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon">
                      <Pencil className="size-4" />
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
      </Card>
    </div>
  );
}
