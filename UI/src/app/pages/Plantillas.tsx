import { useState } from "react";
import { Plus, Filter } from "lucide-react";
import { PageHeader } from "../components/layout/Shell";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { cn } from "../components/ui/utils";

const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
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
];

type Reserva = {
  dia: number;
  bloque: number;
  duracion: number;
  ambiente: string;
  grupo: string;
  duplicate?: boolean;
};

const RESERVAS: Reserva[] = [
  { dia: 0, bloque: 1, duracion: 2, ambiente: "A-101", grupo: "SIS-301-A" },
  { dia: 0, bloque: 4, duracion: 2, ambiente: "A-102", grupo: "CONT-101" },
  { dia: 1, bloque: 2, duracion: 2, ambiente: "LAB-1", grupo: "SIS-401" },
  { dia: 2, bloque: 1, duracion: 2, ambiente: "A-101", grupo: "SIS-301-A" },
  { dia: 2, bloque: 3, duracion: 3, ambiente: "B-201", grupo: "ADM-202" },
  { dia: 3, bloque: 5, duracion: 2, ambiente: "A-201", grupo: "DER-101", duplicate: true },
  { dia: 4, bloque: 0, duracion: 2, ambiente: "LAB-2", grupo: "SIS-501" },
  { dia: 4, bloque: 6, duracion: 2, ambiente: "A-102", grupo: "CONT-201" },
];

export function PlantillasPage() {
  const [periodo, setPeriodo] = useState("2026-I");

  return (
    <div>
      <PageHeader
        title="Plantillas de reserva"
        description="Matriz semanal recurrente del periodo académico"
        actions={
          <Button className="gap-2">
            <Plus className="size-4" /> Nueva reserva manual
          </Button>
        }
      />

      <Card className="p-3 rounded-sm mb-4 flex flex-wrap items-center gap-2">
        <Select value={periodo} onValueChange={setPeriodo}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2026-I">Periodo 2026-I</SelectItem>
            <SelectItem value="2025-II">Periodo 2025-II</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los ambientes</SelectItem>
            <SelectItem value="A">Bloque A</SelectItem>
            <SelectItem value="B">Bloque B</SelectItem>
            <SelectItem value="LAB">Laboratorios</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los grupos</SelectItem>
            <SelectItem value="sis">Sistemas</SelectItem>
            <SelectItem value="cont">Contabilidad</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" className="gap-2">
          <Filter className="size-4" /> Más filtros
        </Button>
        <div className="flex-1" />
        <div className="text-sm text-muted-foreground">
          {RESERVAS.length} reservas · 1 conflicto
        </div>
      </Card>

      <Card className="rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-[80px_repeat(6,1fr)] border-b border-border bg-muted/40">
              <div className="p-2 text-xs uppercase text-muted-foreground">Hora</div>
              {DIAS.map((d) => (
                <div
                  key={d}
                  className="p-2 text-xs uppercase border-l border-border text-center"
                >
                  {d}
                </div>
              ))}
            </div>
            {BLOQUES.slice(0, -1).map((h, bi) => (
              <div
                key={bi}
                className="grid grid-cols-[80px_repeat(6,1fr)] border-b border-border last:border-b-0"
                style={{ minHeight: 52 }}
              >
                <div className="p-2 text-xs text-muted-foreground bg-muted/30">{h}</div>
                {DIAS.map((_, di) => {
                  const r = RESERVAS.find((x) => x.dia === di && x.bloque === bi);
                  if (r) {
                    return (
                      <div key={di} className="border-l border-border relative">
                        <div
                          className={cn(
                            "absolute inset-x-1 top-1 border-l-4 p-1.5 text-xs leading-tight",
                            r.duplicate
                              ? "bg-red-50 border-red-400 text-red-900"
                              : "bg-sky-50 border-sky-400 text-sky-900",
                          )}
                          style={{ height: `calc(${r.duracion * 52}px - 8px)` }}
                        >
                          <div className="font-medium">{r.ambiente}</div>
                          <div className="opacity-80">{r.grupo}</div>
                          {r.duplicate && (
                            <div className="mt-1 text-[10px] uppercase">
                              ⚠ Conflicto
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={di}
                      className="border-l border-border hover:bg-accent/30 cursor-pointer"
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
