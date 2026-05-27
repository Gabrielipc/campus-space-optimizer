package com.uam.springboot.manager.app.jwt.config;

import com.uam.springboot.manager.app.jwt.CustomUserDetailsService;
import com.uam.springboot.manager.app.jwt.sercurity.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final CustomUserDetailsService userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/auth/**").permitAll()
                        .requestMatchers(
                                "/", "/login", "/inicio", "/index.html", "/assets/**", "/favicon.ico",
                                "/planificacion", "/solver", "/plantillas", "/excepciones",
                                "/solicitudes", "/solicitudes/nueva",
                                "/ambientes", "/equipos", "/bloques",
                                "/facultades", "/carreras", "/profesores", "/coordinadores",
                                "/asignaturas", "/grupos", "/periodos",
                                "/usuarios", "/roles", "/operadores",
                                "/legacy/**", "/crear/**", "/listar/**", "/all/**",
                                "/css/**", "/js/**", "/img/**", "/images/**", "/webjars/**",
                                "/metadata/**"
                        ).permitAll()
                        .requestMatchers(
                                "/ambientes/**", "/asignaturas/**", "/bloques/**", "/carreras/**",
                                "/coordinadores/**", "/equipos/**", "/facultades/**", "/grupos/**",
                                "/operadores-logistica/**", "/periodos/**", "/profesores/**",
                                "/roles/**", "/usuarios/**", "/solicitudes/**", "/solicitud-items/**",
                                "/plantillas/**", "/excepciones/**", "/planificacion/**"
                        ).authenticated()
                        .anyRequest().permitAll()
                )
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)  // Esto está bien, sin sesiones en memoria
                )
                .authenticationProvider(authenticationProvider())
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
