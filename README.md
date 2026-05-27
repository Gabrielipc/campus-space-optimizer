# Campus Space Optimizer

A web-based system for managing university spaces, reservation requests, and academic space planning. The project combines a Spring Boot backend, a React/Vite single-page application, and an OptaPlanner optimization module to support the allocation of classrooms, laboratories, auditoriums, and other academic environments based on capacity, equipment, accessibility, availability, and scheduling constraints.

> **Note:** The user interface is currently available only in Spanish.

## Preview

<img width="1901" height="941" alt="Screenshot 2026-05-26 164321" src="https://github.com/user-attachments/assets/d8122a33-f137-4b3e-8cf6-88c404891c70" />

<img width="1919" height="949" alt="Screenshot 2026-05-26 164337" src="https://github.com/user-attachments/assets/8f6a13ad-a98e-4fe9-8e3e-dd818afcfbe9" />

<img width="1906" height="946" alt="Screenshot 2026-05-26 164351" src="https://github.com/user-attachments/assets/5b9cbd8e-f207-47ba-b397-889d464e1712" />

## Main Features

- JWT-based authentication and protected REST operations.
- Management of academic catalogs, including spaces, equipment, schedules, faculties, careers, professors, coordinators, subjects, groups, periods, users, roles, and logistics operators.
- Registration and tracking of academic reservation requests.
- Management of reservation templates and operational exceptions.
- Daily or date-range planning supported by OptaPlanner.
- Modern React interface with protected routes and navigation shell.
- Legacy Thymeleaf views available under older administrative routes.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Java 17, Spring Boot 3.4.4, Spring MVC, Spring Security |
| Database | PostgreSQL, Spring Data JPA, Hibernate |
| Optimization | OptaPlanner |
| Mapping | MapStruct, Lombok |
| Frontend | React, Vite, TypeScript, Tailwind CSS |
| UI Libraries | Radix UI, Material UI, Lucide React, Recharts |
| Testing | JUnit, Spring Boot Test |

## Project Status

Academic project in active development. It currently includes a modern SPA served by Spring Boot, JWT-protected REST endpoints, legacy Thymeleaf views, and an academic planning workflow powered by OptaPlanner.

# Campus Space Optimizer

Sistema web para gestionar ambientes universitarios, solicitudes de reserva y planificación de espacios académicos. El proyecto combina un backend en Spring Boot, una aplicación SPA desarrollada con React/Vite y un módulo de optimización con OptaPlanner para apoyar la asignación de aulas, laboratorios, auditorios y otros ambientes académicos según capacidad, equipamiento, accesibilidad, disponibilidad y restricciones de horario.

## Funcionalidades principales

- Autenticación con JWT y control de acceso para operaciones REST.
- Gestión de catálogos académicos: ambientes, equipos, bloques horarios, facultades, carreras, profesores, coordinadores, asignaturas, grupos, períodos, usuarios, roles y operadores logísticos.
- Registro y seguimiento de solicitudes de reserva académica.
- Administración de plantillas de reserva y excepciones operativas.
- Planificación diaria o por rango de fechas utilizando OptaPlanner.
- Interfaz moderna en React con rutas protegidas y shell de navegación.
- Vistas legacy en Thymeleaf disponibles bajo rutas administrativas antiguas.

## Stack técnico

| Capa | Tecnología |
| --- | --- |
| Backend | Java 17, Spring Boot 3.4.4, Spring MVC, Spring Security |
| Base de datos | PostgreSQL, Spring Data JPA, Hibernate |
| Optimización | OptaPlanner |
| Mapeo | MapStruct, Lombok |
| Frontend | React, Vite, TypeScript, Tailwind CSS |
| Librerías UI | Radix UI, Material UI, Lucide React, Recharts |
| Testing | JUnit, Spring Boot Test |

## Estado del proyecto

Proyecto académico en evolución. Actualmente incluye una SPA moderna servida por Spring Boot, endpoints REST protegidos por JWT, vistas Thymeleaf legacy y un flujo de planificación académica apoyado por OptaPlanner.
