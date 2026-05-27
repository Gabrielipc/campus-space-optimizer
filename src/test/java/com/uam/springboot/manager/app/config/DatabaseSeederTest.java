package com.uam.springboot.manager.app.config;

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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class DatabaseSeederTest {

    private UsuarioRepository usuarioRepository;
    private RolRepository rolRepository;
    private FacultadRepository facultadRepository;
    private CarreraRepository carreraRepository;
    private CoordinadorRepository coordinadorRepository;
    private OperadorLogisticaRepository operadorLogisticaRepository;
    private ProfesorRepository profesorRepository;
    private EquipoAmbienteRepository equipoAmbienteRepository;
    private AmbienteRepository ambienteRepository;
    private AsignaturaRepository asignaturaRepository;
    private GrupoRepository grupoRepository;
    private PeriodoAcademicoRepository periodoAcademicoRepository;
    private BloqueHorarioRepository bloqueHorarioRepository;
    private SolicitudRepository solicitudRepository;
    private PlantillaReservaRepository plantillaReservaRepository;
    private ExcepcionReservaRepository excepcionReservaRepository;
    private PasswordEncoder passwordEncoder;
    private DatabaseSeeder seeder;

    @BeforeEach
    void setUp() {
        usuarioRepository = mock(UsuarioRepository.class);
        rolRepository = mock(RolRepository.class);
        facultadRepository = mock(FacultadRepository.class);
        carreraRepository = mock(CarreraRepository.class);
        coordinadorRepository = mock(CoordinadorRepository.class);
        operadorLogisticaRepository = mock(OperadorLogisticaRepository.class);
        profesorRepository = mock(ProfesorRepository.class);
        equipoAmbienteRepository = mock(EquipoAmbienteRepository.class);
        ambienteRepository = mock(AmbienteRepository.class);
        asignaturaRepository = mock(AsignaturaRepository.class);
        grupoRepository = mock(GrupoRepository.class);
        periodoAcademicoRepository = mock(PeriodoAcademicoRepository.class);
        bloqueHorarioRepository = mock(BloqueHorarioRepository.class);
        solicitudRepository = mock(SolicitudRepository.class);
        plantillaReservaRepository = mock(PlantillaReservaRepository.class);
        excepcionReservaRepository = mock(ExcepcionReservaRepository.class);
        passwordEncoder = mock(PasswordEncoder.class);

        when(passwordEncoder.encode(any())).thenReturn("hashed-password");
        mockSaveReturnsArgument();

        seeder = new DatabaseSeeder(
                usuarioRepository,
                rolRepository,
                facultadRepository,
                carreraRepository,
                coordinadorRepository,
                operadorLogisticaRepository,
                profesorRepository,
                equipoAmbienteRepository,
                ambienteRepository,
                asignaturaRepository,
                grupoRepository,
                periodoAcademicoRepository,
                bloqueHorarioRepository,
                solicitudRepository,
                plantillaReservaRepository,
                excepcionReservaRepository,
                passwordEncoder
        );
    }

    @Test
    void createsDefaultDataWhenSeedUserDoesNotExist() throws Exception {
        when(usuarioRepository.existsByEmail(DatabaseSeeder.SEED_ADMIN_EMAIL)).thenReturn(false);

        seeder.run();

        verify(rolRepository, atLeastOnce()).save(any());
        verify(usuarioRepository, atLeastOnce()).save(any());
        verify(facultadRepository, atLeastOnce()).save(any());
        verify(carreraRepository, atLeastOnce()).save(any());
        verify(coordinadorRepository, atLeastOnce()).save(any());
        verify(operadorLogisticaRepository, atLeastOnce()).save(any());
        verify(profesorRepository, atLeastOnce()).save(any());
        verify(equipoAmbienteRepository, atLeastOnce()).save(any());
        verify(ambienteRepository, atLeastOnce()).save(any());
        verify(asignaturaRepository, atLeastOnce()).save(any());
        verify(grupoRepository, atLeastOnce()).save(any());
        verify(periodoAcademicoRepository, atLeastOnce()).save(any());
        verify(bloqueHorarioRepository, atLeastOnce()).save(any());
        verify(solicitudRepository, atLeastOnce()).save(any());
        verify(plantillaReservaRepository, atLeastOnce()).save(any());
        verify(excepcionReservaRepository, atLeastOnce()).save(any());
    }

    @Test
    void skipsSeedingWhenSeedUserAlreadyExists() throws Exception {
        when(usuarioRepository.existsByEmail(DatabaseSeeder.SEED_ADMIN_EMAIL)).thenReturn(true);

        seeder.run();

        verify(rolRepository, never()).save(any());
        verify(usuarioRepository, never()).save(any());
        verify(facultadRepository, never()).save(any());
        verify(carreraRepository, never()).save(any());
        verify(solicitudRepository, never()).save(any());
        verify(plantillaReservaRepository, never()).save(any());
    }

    private void mockSaveReturnsArgument() {
        when(rolRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(usuarioRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(facultadRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(carreraRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(coordinadorRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(operadorLogisticaRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(profesorRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(equipoAmbienteRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(ambienteRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(asignaturaRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(grupoRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(periodoAcademicoRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(bloqueHorarioRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(solicitudRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(plantillaReservaRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(excepcionReservaRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
    }
}
