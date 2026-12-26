package ci.oijd.api.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/** Lit « Authorization: Bearer <jeton> » et authentifie la requête si le jeton est valide. */
@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwt;
    private final UtilisateurDetailsService utilisateurs;

    public JwtFilter(JwtService jwt, UtilisateurDetailsService utilisateurs) {
        this.jwt = jwt;
        this.utilisateurs = utilisateurs;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String entete = req.getHeader(HttpHeaders.AUTHORIZATION);
        if (entete != null && entete.startsWith("Bearer ") && SecurityContextHolder.getContext().getAuthentication() == null) {
            jwt.lireEmail(entete.substring(7)).ifPresent(email -> {
                try {
                    UserDetails u = utilisateurs.loadUserByUsername(email);
                    if (u.isEnabled()) {
                        var auth = new UsernamePasswordAuthenticationToken(u, null, u.getAuthorities());
                        auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(req));
                        SecurityContextHolder.getContext().setAuthentication(auth);
                    }
                } catch (UsernameNotFoundException ignore) {
                    // compte supprimé depuis l'émission du jeton : la requête reste anonyme
                }
            });
        }
        chain.doFilter(req, res);
    }
}
