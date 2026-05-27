package com.uam.springboot.manager.app.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    @GetMapping({
            "/",
            "/login",
            "/inicio",
            "/planificacion",
            "/solver",
            "/plantillas",
            "/excepciones",
            "/solicitudes",
            "/solicitudes/nueva",
            "/ambientes",
            "/equipos",
            "/bloques",
            "/facultades",
            "/carreras",
            "/profesores",
            "/coordinadores",
            "/asignaturas",
            "/grupos",
            "/periodos",
            "/usuarios",
            "/roles",
            "/operadores"
    })
    public String appShell() {
        return "forward:/index.html";
    }
}
