package com.uam.springboot.manager.app.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;

import java.util.List;
import java.util.Map;

@ControllerAdvice
public class AppShellModelAdvice {

    private static final Map<String, NavMeta> NAV_META = Map.ofEntries(
            Map.entry("inicio", new NavMeta("inicio", "Inicio", List.of("Inicio"))),
            Map.entry("solicitud", new NavMeta("solicitudes", "Solicitudes", List.of("Solicitudes"))),
            Map.entry("plantillas", new NavMeta("plantillas", "Plantillas de reserva", List.of("Planificacion", "Plantillas"))),
            Map.entry("excepcionReserva", new NavMeta("excepciones", "Excepciones de reserva", List.of("Planificacion", "Excepciones"))),
            Map.entry("planificacion", new NavMeta("planificacion", "Planificacion", List.of("Planificacion"))),
            Map.entry("ambiente", new NavMeta("ambientes", "Ambientes", List.of("Espacios", "Ambientes"))),
            Map.entry("eAmbiente", new NavMeta("equipos", "Equipos de ambiente", List.of("Espacios", "Equipos"))),
            Map.entry("bHorario", new NavMeta("bloques", "Bloques horarios", List.of("Espacios", "Bloques horarios"))),
            Map.entry("facultad", new NavMeta("facultades", "Facultades", List.of("Academico", "Facultades"))),
            Map.entry("carrera", new NavMeta("carreras", "Carreras", List.of("Academico", "Carreras"))),
            Map.entry("profesor", new NavMeta("profesores", "Profesores", List.of("Academico", "Profesores"))),
            Map.entry("coordinador", new NavMeta("coordinadores", "Coordinadores", List.of("Academico", "Coordinadores"))),
            Map.entry("asignatura", new NavMeta("asignaturas", "Asignaturas", List.of("Academico", "Asignaturas"))),
            Map.entry("grupo", new NavMeta("grupos", "Grupos", List.of("Academico", "Grupos"))),
            Map.entry("pAcademico", new NavMeta("periodos", "Periodos academicos", List.of("Academico", "Periodos"))),
            Map.entry("usuario", new NavMeta("usuarios", "Usuarios", List.of("Seguridad", "Usuarios"))),
            Map.entry("roles", new NavMeta("roles", "Roles", List.of("Seguridad", "Roles"))),
            Map.entry("rol", new NavMeta("roles", "Roles", List.of("Seguridad", "Roles"))),
            Map.entry("oLogistico", new NavMeta("operadores", "Operadores logisticos", List.of("Seguridad", "Operadores")))
    );

    @ModelAttribute("activeRoute")
    public String activeRoute(HttpServletRequest request) {
        return resolveMeta(request).activeRoute();
    }

    @ModelAttribute("pageTitle")
    public String pageTitle(HttpServletRequest request) {
        return resolveMeta(request).title();
    }

    @ModelAttribute("breadcrumbs")
    public List<String> breadcrumbs(HttpServletRequest request) {
        return resolveMeta(request).breadcrumbs();
    }

    private NavMeta resolveMeta(HttpServletRequest request) {
        String[] segments = request.getRequestURI().replaceFirst("^" + request.getContextPath(), "")
                .replaceFirst("^/", "")
                .split("/");
        if (segments.length == 0 || segments[0].isBlank()) {
            return NAV_META.get("inicio");
        }
        if ("inicio".equals(segments[0])) {
            return NAV_META.get("inicio");
        }
        String entity = segments.length > 1 ? segments[1] : segments[0];
        return NAV_META.getOrDefault(entity, new NavMeta(entity, titleize(entity), List.of(titleize(entity))));
    }

    private String titleize(String value) {
        if (value == null || value.isBlank()) {
            return "Inicio";
        }
        return Character.toUpperCase(value.charAt(0)) + value.substring(1).replace("-", " ");
    }

    private record NavMeta(String activeRoute, String title, List<String> breadcrumbs) {
    }
}
