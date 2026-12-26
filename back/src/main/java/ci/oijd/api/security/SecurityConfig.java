package ci.oijd.api.security;

import ci.oijd.api.config.AppProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.ArrayList;
import java.util.List;

@Configuration
public class SecurityConfig {

    @Bean
    SecurityFilterChain filtres(HttpSecurity http, JwtFilter jwtFilter, CorsConfigurationSource corsConfigurationSource) throws Exception {
        return http
                .csrf(c -> c.disable()) // API sans session ni cookie : le jeton JWT protège les requêtes
                .cors(c -> c.configurationSource(corsConfigurationSource)) // règles CORS ci-dessous, branchées explicitement
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(a -> a
                        // Contenus publics du site
                        .requestMatchers(HttpMethod.GET, "/api/actualites/**", "/api/appels/**", "/api/departements/**",
                                "/api/partenaires/**", "/api/sections/**", "/api/bureau/**").permitAll()
                        // Candidature sans compte : dépôt et suivi
                        .requestMatchers(HttpMethod.POST, "/api/candidatures").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/candidatures/*").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/auth/login", "/api/auth/activation").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/medias/**").permitAll()
                        // Documentation
                        .requestMatchers("/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs/**").permitAll()
                        .requestMatchers("/error").permitAll()
                        // Administration
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource(AppProperties props) {
        CorsConfiguration c = new CorsConfiguration();
        // Origines de CORS_ORIGINES, plus toujours l'adresse du site (FRONT_URL) et ses aperçus Vercel :
        // le site en production reste autorisé même si CORS_ORIGINES est incomplet.
        List<String> origines = new ArrayList<>(props.cors().origines().stream().map(String::trim).filter(o -> !o.isEmpty()).toList());
        String site = props.frontUrl().replaceAll("/+$", "");
        origines.add(site);
        if (site.endsWith(".vercel.app")) {
            origines.add(site.replace(".vercel.app", "-*.vercel.app"));
        }
        c.setAllowedOriginPatterns(origines);
        c.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        c.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        c.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", c);
        return source;
    }

    @Bean
    PasswordEncoder encodeur() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
