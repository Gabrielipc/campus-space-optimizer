import { useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { PageHeader, ROUTE_TITLES } from "../components/layout/Shell";
import type { RouteKey } from "../components/layout/Shell";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { StatusBadge } from "../components/common/StatusBadge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Checkbox } from "../components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

type Column = { key: string; label: string; tone?: "neutral" | "muted" | "badge" };

type Config = {
  description: string;
  columns: Column[];
  rows: Record<string, any>[];
  formFields: { key: string; label: string; type: "text" | "select" | "checkbox"; options?: string[] }[];
};

const CONFIGS: Partial<Record<RouteKey, Config>> = {
  equipos: {
    description: "Catálogo de equipamiento disponible en aulas y laboratorios",
    columns: [
      { key: "nombre", label: "Nombre" },
      { key: "descripcion", label: "Descripción", tone: "muted" },
    ],
    rows: [
      { nombre: "Proyector HD", descripcion: "Proyector multimedia con HDMI" },
      { nombre: "Pizarra digital", descripcion: "Pizarra interactiva 75''" },
      { nombre: "Audio profesional", descripcion: "Sistema de altavoces y micrófono" },
      { nombre: "PCs estación", descripcion: "Computadora estudiantil estándar" },
    ],
    formFields: [
      { key: "nombre", label: "Nombre", type: "text" },
      { key: "descripcion", label: "Descripción", type: "text" },
    ],
  },
  bloques: {
    description: "Bloques horarios estándar del periodo académico",
    columns: [
      { key: "indice", label: "#" },
      { key: "inicio", label: "Hora inicio" },
      { key: "fin", label: "Hora fin" },
    ],
    rows: [
      { indice: 1, inicio: "07:00", fin: "08:00" },
      { indice: 2, inicio: "08:00", fin: "09:00" },
      { indice: 3, inicio: "09:00", fin: "10:00" },
      { indice: 4, inicio: "10:00", fin: "11:00" },
      { indice: 5, inicio: "11:00", fin: "12:00" },
    ],
    formFields: [
      { key: "indice", label: "Índice", type: "text" },
      { key: "inicio", label: "Hora inicio", type: "text" },
      { key: "fin", label: "Hora fin", type: "text" },
    ],
  },
  facultades: {
    description: "Unidades académicas de la institución",
    columns: [
      { key: "codigo", label: "Código" },
      { key: "nombre", label: "Nombre" },
      { key: "decano", label: "Decano", tone: "muted" },
    ],
    rows: [
      { codigo: "FIS", nombre: "Ingeniería de Sistemas", decano: "Dr. P. Aguirre" },
      { codigo: "FCE", nombre: "Ciencias Económicas", decano: "Dra. R. Linares" },
      { codigo: "FDE", nombre: "Derecho", decano: "Dr. H. Quispe" },
    ],
    formFields: [
      { key: "codigo", label: "Código", type: "text" },
      { key: "nombre", label: "Nombre", type: "text" },
      { key: "decano", label: "Decano", type: "text" },
    ],
  },
  carreras: {
    description: "Carreras adscritas a cada facultad",
    columns: [
      { key: "codigo", label: "Código" },
      { key: "nombre", label: "Nombre" },
      { key: "facultad", label: "Facultad", tone: "muted" },
    ],
    rows: [
      { codigo: "SIS", nombre: "Ingeniería de Sistemas", facultad: "FIS" },
      { codigo: "CONT", nombre: "Contabilidad", facultad: "FCE" },
      { codigo: "ADM", nombre: "Administración", facultad: "FCE" },
      { codigo: "DER", nombre: "Derecho", facultad: "FDE" },
    ],
    formFields: [
      { key: "codigo", label: "Código", type: "text" },
      { key: "nombre", label: "Nombre", type: "text" },
      {
        key: "facultad",
        label: "Facultad",
        type: "select",
        options: ["FIS", "FCE", "FDE"],
      },
    ],
  },
  profesores: {
    description: "Cuerpo docente activo",
    columns: [
      { key: "nombre", label: "Nombre" },
      { key: "email", label: "Email", tone: "muted" },
      { key: "carrera", label: "Carrera" },
    ],
    rows: [
      { nombre: "Dr. R. Mora", email: "rmora@UAM.edu", carrera: "Sistemas" },
      { nombre: "Mg. L. Salas", email: "lsalas@UAM.edu", carrera: "Sistemas" },
      { nombre: "Lic. J. Pérez", email: "jperez@UAM.edu", carrera: "Contabilidad" },
      { nombre: "Mg. C. Vega", email: "cvega@UAM.edu", carrera: "Derecho" },
    ],
    formFields: [
      { key: "nombre", label: "Nombre completo", type: "text" },
      { key: "email", label: "Email", type: "text" },
      {
        key: "carrera",
        label: "Carrera",
        type: "select",
        options: ["Sistemas", "Contabilidad", "Derecho"],
      },
    ],
  },
  coordinadores: {
    description: "Coordinadores académicos por carrera",
    columns: [
      { key: "usuario", label: "Usuario" },
      { key: "nombre", label: "Nombre" },
      { key: "carrera", label: "Carrera", tone: "muted" },
    ],
    rows: [
      { usuario: "mrios", nombre: "Dra. M. Ríos", carrera: "Sistemas" },
      { usuario: "jperez", nombre: "Lic. J. Pérez", carrera: "Contabilidad" },
      { usuario: "cvega", nombre: "Mg. C. Vega", carrera: "Derecho" },
    ],
    formFields: [
      {
        key: "usuario",
        label: "Usuario",
        type: "select",
        options: ["mrios", "jperez", "cvega"],
      },
      { key: "nombre", label: "Nombre", type: "text" },
      {
        key: "carrera",
        label: "Carrera",
        type: "select",
        options: ["Sistemas", "Contabilidad", "Derecho"],
      },
    ],
  },
  asignaturas: {
    description: "Catálogo de cursos ofrecidos",
    columns: [
      { key: "codigo", label: "Código" },
      { key: "nombre", label: "Nombre" },
      { key: "equipos", label: "Equipos requeridos", tone: "badge" },
    ],
    rows: [
      { codigo: "PR2", nombre: "Programación II", equipos: ["Proyector"] },
      { codigo: "BD1", nombre: "Bases de Datos", equipos: ["Proyector", "PCs"] },
      { codigo: "IA1", nombre: "Inteligencia Artificial", equipos: ["PCs", "Red"] },
    ],
    formFields: [
      { key: "codigo", label: "Código", type: "text" },
      { key: "nombre", label: "Nombre", type: "text" },
    ],
  },
  grupos: {
    description: "Grupos de estudiantes por asignatura",
    columns: [
      { key: "codigo", label: "Código" },
      { key: "asignatura", label: "Asignatura", tone: "muted" },
      { key: "profesor", label: "Profesor" },
      { key: "estudiantes", label: "Estudiantes" },
    ],
    rows: [
      { codigo: "SIS-301-A", asignatura: "Programación II", profesor: "Dr. R. Mora", estudiantes: 32 },
      { codigo: "SIS-201-A", asignatura: "Bases de Datos", profesor: "Mg. L. Salas", estudiantes: 28 },
      { codigo: "CONT-101", asignatura: "Contabilidad I", profesor: "Lic. J. Pérez", estudiantes: 35 },
    ],
    formFields: [
      { key: "codigo", label: "Código del grupo", type: "text" },
      {
        key: "asignatura",
        label: "Asignatura",
        type: "select",
        options: ["Programación II", "Bases de Datos", "Contabilidad I"],
      },
      {
        key: "profesor",
        label: "Profesor",
        type: "select",
        options: ["Dr. R. Mora", "Mg. L. Salas", "Lic. J. Pérez"],
      },
    ],
  },
  periodos: {
    description: "Periodos académicos del sistema",
    columns: [
      { key: "codigo", label: "Código" },
      { key: "inicio", label: "Inicio" },
      { key: "fin", label: "Fin" },
      { key: "estado", label: "Estado", tone: "badge" },
    ],
    rows: [
      { codigo: "2026-I", inicio: "11/03/2026", fin: "20/07/2026", estado: ["Activo"] },
      { codigo: "2025-II", inicio: "12/08/2025", fin: "20/12/2025", estado: ["Cerrado"] },
    ],
    formFields: [
      { key: "codigo", label: "Código", type: "text" },
      { key: "inicio", label: "Inicio", type: "text" },
      { key: "fin", label: "Fin", type: "text" },
    ],
  },
  usuarios: {
    description: "Cuentas de acceso al sistema",
    columns: [
      { key: "email", label: "Email" },
      { key: "nombre", label: "Nombre" },
      { key: "roles", label: "Roles", tone: "badge" },
    ],
    rows: [
      { email: "admin@UAM.edu", nombre: "Administrador", roles: ["ADMIN"] },
      { email: "mrios@UAM.edu", nombre: "Dra. M. Ríos", roles: ["COORDINADOR"] },
      { email: "logist@UAM.edu", nombre: "Operador Log.", roles: ["OPERADOR"] },
    ],
    formFields: [
      { key: "email", label: "Email", type: "text" },
      { key: "nombre", label: "Nombre", type: "text" },
    ],
  },
  roles: {
    description: "Roles y permisos del sistema",
    columns: [
      { key: "nombre", label: "Nombre" },
      { key: "descripcion", label: "Descripción", tone: "muted" },
    ],
    rows: [
      { nombre: "ADMIN", descripcion: "Administración total del sistema" },
      { nombre: "COORDINADOR", descripcion: "Crea y gestiona solicitudes" },
      { nombre: "OPERADOR", descripcion: "Ejecuta solver y revisa planificación" },
    ],
    formFields: [
      { key: "nombre", label: "Nombre", type: "text" },
      { key: "descripcion", label: "Descripción", type: "text" },
    ],
  },
  operadores: {
    description: "Personal logístico que opera la planificación diaria",
    columns: [
      { key: "nombre", label: "Nombre" },
      { key: "email", label: "Email", tone: "muted" },
      { key: "turno", label: "Turno" },
    ],
    rows: [
      { nombre: "Carlos M.", email: "cm@UAM.edu", turno: "Mañana" },
      { nombre: "Sofía L.", email: "sl@UAM.edu", turno: "Tarde" },
    ],
    formFields: [
      { key: "nombre", label: "Nombre", type: "text" },
      { key: "email", label: "Email", type: "text" },
      { key: "turno", label: "Turno", type: "select", options: ["Mañana", "Tarde", "Noche"] },
    ],
  },
};

export function CatalogoPage({ route }: { route: RouteKey }) {
  const cfg = CONFIGS[route];
  const meta = ROUTE_TITLES[route];
  const [open, setOpen] = useState(false);

  if (!cfg) {
    return (
      <div>
        <PageHeader title={meta.title} />
        <Card className="p-10 text-center text-muted-foreground rounded-sm">
          Sección en construcción.
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={meta.title}
        description={cfg.description}
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" /> Nuevo
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-sm">
              <DialogHeader>
                <DialogTitle>Nuevo registro</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                {cfg.formFields.map((f) => (
                  <div key={f.key} className="space-y-1.5">
                    <Label>{f.label}</Label>
                    {f.type === "text" ? (
                      <Input placeholder={f.label} />
                    ) : f.type === "select" ? (
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          {f.options?.map((o) => (
                            <SelectItem key={o} value={o}>
                              {o}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Checkbox id={f.key} />
                        <Label htmlFor={f.key} className="text-sm cursor-pointer">
                          Activar
                        </Label>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setOpen(false)}>Guardar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card className="rounded-sm">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="size-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar…" className="pl-8" />
          </div>
          <div className="text-sm text-muted-foreground ml-auto">
            {cfg.rows.length} registros
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              {cfg.columns.map((c) => (
                <TableHead key={c.key}>{c.label}</TableHead>
              ))}
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cfg.rows.map((r, i) => (
              <TableRow key={i}>
                {cfg.columns.map((c) => {
                  const v = r[c.key];
                  if (c.tone === "badge" && Array.isArray(v)) {
                    return (
                      <TableCell key={c.key}>
                        <div className="flex flex-wrap gap-1">
                          {v.map((x: string) => (
                            <StatusBadge key={x} tone="neutral">
                              {x}
                            </StatusBadge>
                          ))}
                        </div>
                      </TableCell>
                    );
                  }
                  return (
                    <TableCell
                      key={c.key}
                      className={c.tone === "muted" ? "text-muted-foreground" : ""}
                    >
                      {Array.isArray(v) ? v.join(", ") : v}
                    </TableCell>
                  );
                })}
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
