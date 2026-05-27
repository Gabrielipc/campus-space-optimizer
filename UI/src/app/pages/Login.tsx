import { useState } from "react";
import { GraduationCap, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Alert, AlertDescription } from "../components/ui/alert";
import { login } from "../lib/auth";

export function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("admin@UAM.edu");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      setError("Credenciales invalidas. Revise email y contrasena.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Credenciales invalidas.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex bg-muted/40">
      <div className="hidden lg:flex flex-1 bg-primary text-primary-foreground p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="size-9 bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center">
            <GraduationCap className="size-5" />
          </div>
          <span>Aulas UAM</span>
        </div>
        <div>
          <h1 className="text-primary-foreground mb-3" style={{ fontSize: "1.875rem" }}>
            Gestion academica de espacios
          </h1>
          <p className="text-primary-foreground/80 max-w-md text-sm leading-relaxed">
            Plataforma institucional para administracion de ambientes, planificacion
            semanal de aulas, asignacion automatica con solver y control de excepciones.
          </p>
        </div>
        <div className="text-xs text-primary-foreground/60">
          2026 Universidad Tecnica Nacional - Vicerrectorado Academico
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-sm bg-background border border-border p-8"
        >
          <div className="mb-6">
            <h2 className="mb-1">Iniciar sesion</h2>
            <p className="text-sm text-muted-foreground">
              Acceda con sus credenciales institucionales.
            </p>
          </div>

          {error && (
            <Alert className="mb-4 border-destructive/30 bg-destructive/5 text-destructive">
              <AlertCircle className="size-4" />
              <AlertDescription className="text-destructive">{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm">
                Correo institucional
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@UAM.edu"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm">
                Contrasena
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
              />
            </div>
          </div>

          <Button type="submit" className="w-full mt-6" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </Button>

          <div className="mt-4 text-xs text-muted-foreground text-center">
            Problemas para acceder? Contacte a soporte academico.
          </div>
        </form>
      </div>
    </div>
  );
}
