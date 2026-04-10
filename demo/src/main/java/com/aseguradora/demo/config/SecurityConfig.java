package com.aseguradora.demo.config;

import com.aseguradora.demo.security.CustomUserDetailsService;
import com.aseguradora.demo.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final CustomUserDetailsService customUserDetailsService;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        AccessDeniedHandler accessDeniedHandler = (request, response, accessDeniedException) -> {
            response.setStatus(403);
            response.setContentType("application/json");
            // Retornamos la causa para que veas "por qué" el backend lo denegó.
            String message = accessDeniedException != null ? accessDeniedException.getMessage() : "Access denied";
            response.getWriter().write(
                "{"
                    + "\"status\":403,"
                    + "\"error\":\"Forbidden\","
                    + "\"message\":\"" + message.replace("\"", "\\\"") + "\","
                    + "\"path\":\"" + request.getRequestURI() + "\","
                    + "\"method\":\"" + request.getMethod() + "\""
                    + "}"
            );
        };

        http
            .csrf(csrf -> csrf.disable())
            .cors(Customizer.withDefaults())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Importante para CORS: los preflight (OPTIONS) no llevan Authorization.
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                // Spring Boot usa /error internamente al manejar errores; si no lo permitimos,
                // enmascara el error real del endpoint con un 401/403.
                .requestMatchers("/error").permitAll()
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/admin-users").permitAll() // Para permitir registro
                // Algunos clientes envían la URL con barra final (/api/policies/)
                .requestMatchers(HttpMethod.POST, "/api/policies", "/api/policies/").permitAll() // Creación de pólizas desde wizard
                .anyRequest().authenticated()
            )
            .exceptionHandling(ex -> ex
                .accessDeniedHandler(accessDeniedHandler)
                // Para casos de 401, también devolvemos algo legible en JSON.
                .authenticationEntryPoint((request, response, authException) -> {
                    response.setStatus(401);
                    response.setContentType("application/json");
                    String message = authException != null ? authException.getMessage() : "Unauthorized";
                    response.getWriter().write(
                        "{"
                            + "\"status\":401,"
                            + "\"error\":\"Unauthorized\","
                            + "\"message\":\"" + message.replace("\"", "\\\"") + "\","
                            + "\"path\":\"" + request.getRequestURI() + "\","
                            + "\"method\":\"" + request.getMethod() + "\""
                            + "}"
                    );
                })
            )
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider(customUserDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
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
