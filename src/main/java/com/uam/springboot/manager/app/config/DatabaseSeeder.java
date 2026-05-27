package com.uam.springboot.manager.app.config;

import com.uam.springboot.manager.app.model.catalogos.Ambiente;
import com.uam.springboot.manager.app.model.catalogos.Asignatura;
import com.uam.springboot.manager.app.model.catalogos.BloqueHorario;
import com.uam.springboot.manager.app.model.catalogos.Carrera;
import com.uam.springboot.manager.app.model.catalogos.Coordinador;
import com.uam.springboot.manager.app.model.catalogos.DIASSEMANA;
import com.uam.springboot.manager.app.model.catalogos.ESTADOAMBIENTE;
import com.uam.springboot.manager.app.model.catalogos.EquipoAmbiente;
import com.uam.springboot.manager.app.model.catalogos.Facultad;
import com.uam.springboot.manager.app.model.catalogos.Grupo;
import com.uam.springboot.manager.app.model.catalogos.OperadorLogistica;
import com.uam.springboot.manager.app.model.catalogos.PeriodoAcademico;
import com.uam.springboot.manager.app.model.catalogos.Profesor;
import com.uam.springboot.manager.app.model.catalogos.Rol;
import com.uam.springboot.manager.app.model.catalogos.TIPOAMBIENTE;
import com.uam.springboot.manager.app.model.catalogos.TIPOSEMESTRE;
import com.uam.springboot.manager.app.model.catalogos.Usuario;
import com.uam.springboot.manager.app.model.operacion.ExcepcionReserva;
import com.uam.springboot.manager.app.model.operacion.PlantillaReserva;
import com.uam.springboot.manager.app.model.operacion.TIPOEXCEPCION;
import com.uam.springboot.manager.app.model.solicitud.Solicitud;
import com.uam.springboot.manager.app.model.solicitud.SolicitudItem;
import com.uam.springboot.manager.app.repository.catalogos.AmbienteRepository;
import com.uam.springboot.manager.app.repository.catalogos.AsignaturaRepository;
import com.uam.springboot.manager.app.repository.catalogos.BloqueHorarioRepository;
import com.uam.springboot.manager.app.repository.catalogos.CarreraRepository;
import com.uam.springboot.manager.app.repository.catalogos.CoordinadorRepository;
import com.uam.springboot.manager.app.repository.catalogos.EquipoAmbienteRepository;
import com.uam.springboot.manager.app.repository.catalogos.FacultadRepository;
import com.uam.springboot.manager.app.repository.catalogos.GrupoRepository;
import com.uam.springboot.manager.app.repository.catalogos.OperadorLogisticaRepository;
import com.uam.springboot.manager.app.repository.catalogos.PeriodoAcademicoRepository;
import com.uam.springboot.manager.app.repository.catalogos.ProfesorRepository;
import com.uam.springboot.manager.app.repository.catalogos.RolRepository;
import com.uam.springboot.manager.app.repository.catalogos.UsuarioRepository;
import com.uam.springboot.manager.app.repository.operacion.ExcepcionReservaRepository;
import com.uam.springboot.manager.app.repository.operacion.PlantillaReservaRepository;
import com.uam.springboot.manager.app.repository.solicitud.SolicitudRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Component
@Profile("seed")
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    public static final String SEED_ADMIN_EMAIL = "admin@uam.edu.ni";

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final FacultadRepository facultadRepository;
    private final CarreraRepository carreraRepository;
    private final CoordinadorRepository coordinadorRepository;
    private final OperadorLogisticaRepository operadorLogisticaRepository;
    private final ProfesorRepository profesorRepository;
    private final EquipoAmbienteRepository equipoAmbienteRepository;
    private final AmbienteRepository ambienteRepository;
    private final AsignaturaRepository asignaturaRepository;
    private final GrupoRepository grupoRepository;
    private final PeriodoAcademicoRepository periodoAcademicoRepository;
    private final BloqueHorarioRepository bloqueHorarioRepository;
    private final SolicitudRepository solicitudRepository;
    private final PlantillaReservaRepository plantillaReservaRepository;
    private final ExcepcionReservaRepository excepcionReservaRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (usuarioRepository.existsByEmail(SEED_ADMIN_EMAIL)) {
            return;
        }

        Rol admin = rol("ADMIN");
        Rol coordinadorRol = rol("COORDINADOR");
        Rol logisticaRol = rol("LOGISTICA");
        Rol usuarioRol = rol("USER");

        usuario("Admin Seed", SEED_ADMIN_EMAIL, "admin123", Set.of(admin, usuarioRol));
        Usuario coordUser = usuario("Coordinadora Ingenieria", "coord@uam.edu.ni", "coord123", Set.of(coordinadorRol, usuarioRol));
        Usuario logisticaUser = usuario("Operador Logistica", "logistica@uam.edu.ni", "logistica123", Set.of(logisticaRol, usuarioRol));

        Facultad facultad = facultad("FCT", "Facultad de Ciencias y Tecnologia");
        Carrera carrera = carrera("ISI", "Ingenieria en Sistemas", facultad);
        Coordinador coordinador = coordinador(coordUser, carrera);
        operadorLogistica(logisticaUser);

        Profesor profesorAccesible = profesor("Dra. Ana Martinez", "ana.martinez@uam.edu.ni", true);
        Profesor profesorGeneral = profesor("Msc. Luis Gutierrez", "luis.gutierrez@uam.edu.ni", false);

        EquipoAmbiente proyector = equipo("PROY", "Proyector multimedia");
        EquipoAmbiente laboratorio = equipo("LAB", "Computadoras para laboratorio");
        EquipoAmbiente audio = equipo("AUDIO", "Sistema de audio");

        Ambiente aula101 = ambiente("A-101", 35, true, TIPOAMBIENTE.AULA, Set.of(proyector));
        Ambiente lab201 = ambiente("LAB-201", 28, true, TIPOAMBIENTE.AULA, Set.of(proyector, laboratorio));
        Ambiente auditorio = ambiente("AUD-01", 120, true, TIPOAMBIENTE.AUDITORIO, Set.of(proyector, audio));

        Asignatura programacion = asignatura("SIS-101", "Programacion I", 28, Set.of(laboratorio, proyector));
        Asignatura basesDatos = asignatura("SIS-205", "Bases de Datos", 30, Set.of(laboratorio, proyector));
        Asignatura gestion = asignatura("ADM-110", "Gestion de Proyectos", 40, Set.of(proyector));

        Grupo grupoProgramacion = grupo("SIS-101-G1", programacion, profesorGeneral, 26, 1);
        Grupo grupoBasesDatos = grupo("SIS-205-G1", basesDatos, profesorAccesible, 24, 1);
        Grupo grupoGestion = grupo("ADM-110-G1", gestion, profesorGeneral, 38, 1);

        PeriodoAcademico periodo = periodo();
        List<BloqueHorario> bloques = bloques();

        Solicitud solicitud = solicitud(coordinador, periodo);
        solicitudItem(solicitud, Set.of(DIASSEMANA.LUNES, DIASSEMANA.MIERCOLES), bloques.get(1), 2, grupoProgramacion, 1, "Requiere laboratorio equipado.");
        solicitudItem(solicitud, Set.of(DIASSEMANA.MARTES), bloques.get(3), 2, grupoBasesDatos, 1, "Profesor requiere ambiente accesible.");
        solicitudItem(solicitud, Set.of(DIASSEMANA.JUEVES), bloques.get(2), 1, grupoGestion, 1, "Grupo grande, preferible auditorio.");
        solicitudRepository.save(solicitud);

        PlantillaReserva plantillaProgramacion = plantilla(periodo, DIASSEMANA.LUNES, lab201, bloques.get(1), grupoProgramacion);
        plantilla(periodo, DIASSEMANA.MIERCOLES, lab201, bloques.get(1), grupoProgramacion);
        plantilla(periodo, DIASSEMANA.MARTES, aula101, bloques.get(3), grupoBasesDatos);
        plantilla(periodo, DIASSEMANA.JUEVES, auditorio, bloques.get(2), grupoGestion);

        excepcion(plantillaProgramacion, LocalDate.now().plusWeeks(1), TIPOEXCEPCION.MODIFICACION, aula101, bloques.get(2), grupoProgramacion);
    }

    private Rol rol(String nombre) {
        Rol rol = new Rol();
        rol.setNombre(nombre);
        return rolRepository.save(rol);
    }

    private Usuario usuario(String nombre, String email, String password, Set<Rol> roles) {
        Usuario usuario = new Usuario();
        usuario.setNombre(nombre);
        usuario.setEmail(email);
        usuario.setPasswordHash(passwordEncoder.encode(password));
        usuario.setRoles(roles);
        return usuarioRepository.save(usuario);
    }

    private Facultad facultad(String codigo, String nombre) {
        Facultad facultad = new Facultad();
        facultad.setCodigo(codigo);
        facultad.setNombre(nombre);
        return facultadRepository.save(facultad);
    }

    private Carrera carrera(String codigo, String nombre, Facultad facultad) {
        Carrera carrera = new Carrera();
        carrera.setCodigo(codigo);
        carrera.setNombre(nombre);
        carrera.setFacultad(facultad);
        return carreraRepository.save(carrera);
    }

    private Coordinador coordinador(Usuario usuario, Carrera carrera) {
        Coordinador coordinador = new Coordinador();
        coordinador.setUsuario(usuario);
        coordinador.setCarreraCoordinada(carrera);
        return coordinadorRepository.save(coordinador);
    }

    private OperadorLogistica operadorLogistica(Usuario usuario) {
        OperadorLogistica operador = new OperadorLogistica();
        operador.setUsuario(usuario);
        return operadorLogisticaRepository.save(operador);
    }

    private Profesor profesor(String nombre, String email, boolean necesitaAccesibilidad) {
        Profesor profesor = new Profesor();
        profesor.setNombre(nombre);
        profesor.setEmail(email);
        profesor.setNecesitaAccesibilidad(necesitaAccesibilidad);
        return profesorRepository.save(profesor);
    }

    private EquipoAmbiente equipo(String codigo, String descripcion) {
        EquipoAmbiente equipo = new EquipoAmbiente();
        equipo.setCodigo(codigo);
        equipo.setDescripcion(descripcion);
        return equipoAmbienteRepository.save(equipo);
    }

    private Ambiente ambiente(String codigo, int capacidad, boolean accesible, TIPOAMBIENTE tipo, Set<EquipoAmbiente> equipos) {
        Ambiente ambiente = new Ambiente();
        ambiente.setCodigo(codigo);
        ambiente.setCapacidad(capacidad);
        ambiente.setAccesible(accesible);
        ambiente.setEstado(ESTADOAMBIENTE.ACTIVO);
        ambiente.setTipoAmbiente(tipo);
        ambiente.setEquiposAmbiente(equipos);
        return ambienteRepository.save(ambiente);
    }

    private Asignatura asignatura(String codigo, String nombre, int capacidad, Set<EquipoAmbiente> equiposNecesarios) {
        Asignatura asignatura = new Asignatura();
        asignatura.setCodigo(codigo);
        asignatura.setNombre(nombre);
        asignatura.setCapacidadSugerida(capacidad);
        asignatura.setEquiposNecesarios(equiposNecesarios);
        return asignaturaRepository.save(asignatura);
    }

    private Grupo grupo(String codigo, Asignatura asignatura, Profesor profesor, int estudiantes, int numeroGrupo) {
        Grupo grupo = new Grupo();
        grupo.setCodigo(codigo);
        grupo.setAsignatura(asignatura);
        grupo.setProfesor(profesor);
        grupo.setNumeroEstudiantes(estudiantes);
        grupo.setNumeroGrupo(numeroGrupo);
        return grupoRepository.save(grupo);
    }

    private PeriodoAcademico periodo() {
        PeriodoAcademico periodo = new PeriodoAcademico();
        periodo.setCodigo("2026-1");
        periodo.setDescripcion("Primer semestre 2026");
        periodo.setFechaInicio(LocalDate.of(2026, 2, 2));
        periodo.setFechaFin(LocalDate.of(2026, 6, 19));
        periodo.setSemanasTotales(20);
        periodo.setTiposemestre(TIPOSEMESTRE.IMPAR);
        return periodoAcademicoRepository.save(periodo);
    }

    private List<BloqueHorario> bloques() {
        List<BloqueHorario> bloques = new ArrayList<>();
        bloques.add(bloque(1, LocalTime.of(7, 0), LocalTime.of(7, 50)));
        bloques.add(bloque(2, LocalTime.of(7, 50), LocalTime.of(8, 40)));
        bloques.add(bloque(3, LocalTime.of(8, 50), LocalTime.of(9, 40)));
        bloques.add(bloque(4, LocalTime.of(9, 40), LocalTime.of(10, 30)));
        bloques.add(bloque(5, LocalTime.of(10, 40), LocalTime.of(11, 30)));
        bloques.add(bloque(6, LocalTime.of(11, 30), LocalTime.of(12, 20)));
        return bloques;
    }

    private BloqueHorario bloque(int indice, LocalTime inicio, LocalTime fin) {
        BloqueHorario bloque = new BloqueHorario();
        bloque.setIndice(indice);
        bloque.setHoraInicio(inicio);
        bloque.setHoraFin(fin);
        bloque.setDuracionMin(50);
        return bloqueHorarioRepository.save(bloque);
    }

    private Solicitud solicitud(Coordinador coordinador, PeriodoAcademico periodo) {
        Solicitud solicitud = new Solicitud();
        solicitud.setCoordinador(coordinador);
        solicitud.setPeriodo(periodo);
        return solicitud;
    }

    private void solicitudItem(Solicitud solicitud, Set<DIASSEMANA> dias, BloqueHorario bloqueInicio, int duracionBloques,
                               Grupo grupo, int numeroGrupos, String observaciones) {
        SolicitudItem item = new SolicitudItem();
        item.setSolicitud(solicitud);
        item.setDiasSemana(dias);
        item.setBloqueInicio(bloqueInicio);
        item.setDuracionBloques(duracionBloques);
        item.setGrupo(grupo);
        item.setNumeroGrupos(numeroGrupos);
        item.setObservaciones(observaciones);
        solicitud.getItems().add(item);
    }

    private PlantillaReserva plantilla(PeriodoAcademico periodo, DIASSEMANA dia, Ambiente ambiente,
                                       BloqueHorario bloque, Grupo grupo) {
        PlantillaReserva plantilla = new PlantillaReserva();
        plantilla.setPeriodo(periodo);
        plantilla.setDiaSemana(dia);
        plantilla.setAmbiente(ambiente);
        plantilla.setTimeSlot(bloque);
        plantilla.setGrupo(grupo);
        return plantillaReservaRepository.save(plantilla);
    }

    private ExcepcionReserva excepcion(PlantillaReserva plantilla, LocalDate fecha, TIPOEXCEPCION tipo,
                                       Ambiente nuevoAmbiente, BloqueHorario nuevoTimeSlot, Grupo grupo) {
        ExcepcionReserva excepcion = new ExcepcionReserva();
        excepcion.setPlantilla(plantilla);
        excepcion.setFecha(fecha);
        excepcion.setTipo(tipo);
        excepcion.setNuevoAmbiente(nuevoAmbiente);
        excepcion.setNuevoTimeSlot(nuevoTimeSlot);
        excepcion.setGrupo(grupo);
        return excepcionReservaRepository.save(excepcion);
    }
}
