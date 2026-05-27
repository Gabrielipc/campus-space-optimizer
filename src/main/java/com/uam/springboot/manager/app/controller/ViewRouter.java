package com.uam.springboot.manager.app.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.util.List;
import java.util.Map;

@Controller
@RequestMapping({"/crear/{entidad}", "/listar/{entidad}", "/all/{entidad}"})
public class ViewRouter {

    private static final Map<String, String> DTO_NAMES = Map.ofEntries(
            Map.entry("ambiente", "AmbienteRequestDTO"),
            Map.entry("asignatura", "AsignaturaRequestDTO"),
            Map.entry("bHorario", "BloqueHorarioRequestDTO"),
            Map.entry("bloque", "BloqueHorarioRequestDTO"),
            Map.entry("carrera", "CarreraRequestDTO"),
            Map.entry("coordinador", "CoordinadorRequestDTO"),
            Map.entry("eAmbiente", "EquipoAmbienteRequestDTO"),
            Map.entry("equipo", "EquipoAmbienteRequestDTO"),
            Map.entry("facultad", "FacultadRequestDTO"),
            Map.entry("grupo", "GrupoRequestDTO"),
            Map.entry("oLogistico", "OperadorLogisticaRequestDTO"),
            Map.entry("operadorLogistica", "OperadorLogisticaRequestDTO"),
            Map.entry("pAcademico", "PeriodoAcademicoRequestDTO"),
            Map.entry("periodo", "PeriodoAcademicoRequestDTO"),
            Map.entry("profesor", "ProfesorRequestDTO"),
            Map.entry("rol", "RolRequestDTO"),
            Map.entry("roles", "RolRequestDTO"),
            Map.entry("usuario", "UsuarioRequestDTO"),
            Map.entry("plantillas", "PlantillaReservaRequestDTO"),
            Map.entry("excepcionReserva", "ExcepcionReservaRequestDTO"),
            Map.entry("solicitud", "SolicitudRequestDTO")
    );

    @GetMapping
    public String route(@PathVariable String entidad, Model model) {
        String pageAction = ServletUriComponentsBuilder.fromCurrentRequest().build().getPath().split("/")[1];
        String dtoName = DTO_NAMES.getOrDefault(entidad, capitalize(entidad) + "RequestDTO");

        model.addAttribute("entitySlug", entidad);
        model.addAttribute("dtoName", dtoName);
        model.addAttribute("pageAction", pageAction);
        model.addAttribute("pageTitle", pageTitle(entidad));
        model.addAttribute("activeRoute", activeRoute(entidad));
        model.addAttribute("breadcrumbs", breadcrumbs(entidad));
        return "entity-crud";
    }

    private String pageTitle(String entity) {
        return switch (entity) {
            case "solicitud" -> "Solicitudes";
            case "plantillas" -> "Plantillas de reserva";
            case "excepcionReserva" -> "Excepciones de reserva";
            case "ambiente" -> "Ambientes";
            case "eAmbiente", "equipo" -> "Equipos de ambiente";
            case "bHorario", "bloque" -> "Bloques horarios";
            case "pAcademico", "periodo" -> "Periodos academicos";
            case "oLogistico", "operadorLogistica" -> "Operadores logisticos";
            default -> capitalize(entity);
        };
    }

    private String activeRoute(String entity) {
        return switch (entity) {
            case "solicitud" -> "solicitudes";
            case "excepcionReserva" -> "excepciones";
            case "ambiente" -> "ambientes";
            case "eAmbiente", "equipo" -> "equipos";
            case "bHorario", "bloque" -> "bloques";
            case "facultad" -> "facultades";
            case "carrera" -> "carreras";
            case "profesor" -> "profesores";
            case "coordinador" -> "coordinadores";
            case "asignatura" -> "asignaturas";
            case "grupo" -> "grupos";
            case "pAcademico", "periodo" -> "periodos";
            case "usuario" -> "usuarios";
            case "rol", "roles" -> "roles";
            case "oLogistico", "operadorLogistica" -> "operadores";
            default -> entity;
        };
    }

    private List<String> breadcrumbs(String entity) {
        String route = activeRoute(entity);
        if (List.of("plantillas", "excepciones").contains(route)) {
            return List.of("Planificacion", pageTitle(entity));
        }
        if (List.of("ambientes", "equipos", "bloques").contains(route)) {
            return List.of("Espacios", pageTitle(entity));
        }
        if (List.of("facultades", "carreras", "profesores", "coordinadores", "asignaturas", "grupos", "periodos").contains(route)) {
            return List.of("Academico", pageTitle(entity));
        }
        if (List.of("usuarios", "roles", "operadores").contains(route)) {
            return List.of("Seguridad", pageTitle(entity));
        }
        return List.of(pageTitle(entity));
    }

    private String capitalize(String value) {
        if (value == null || value.isBlank()) {
            return value;
        }
        return Character.toUpperCase(value.charAt(0)) + value.substring(1);
    }
}
