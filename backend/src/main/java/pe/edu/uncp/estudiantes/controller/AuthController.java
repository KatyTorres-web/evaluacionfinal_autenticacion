package pe.edu.uncp.estudiantes.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import pe.edu.uncp.estudiantes.dto.AuthResponse;
import pe.edu.uncp.estudiantes.dto.LoginRequest;
import pe.edu.uncp.estudiantes.dto.RegisterRequest;
import pe.edu.uncp.estudiantes.entity.Usuario;
import pe.edu.uncp.estudiantes.exception.ConflictoException;
import pe.edu.uncp.estudiantes.repository.UsuarioRepository;
import pe.edu.uncp.estudiantes.security.JwtService;

/**
 * Pregunta 1: POST /register y POST /login. Ambos devuelven un token JWT.
 */
@RestController
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthController(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder,
                          AuthenticationManager authenticationManager, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest datos) {
        if (usuarioRepository.existsByUsername(datos.username())) {
            throw new ConflictoException("El usuario '" + datos.username() + "' ya existe");
        }
        Usuario usuario = usuarioRepository.save(
                new Usuario(datos.username(), passwordEncoder.encode(datos.password()), datos.nombre()));
        String token = jwtService.generarToken(usuario.getUsername());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(token, usuario.getUsername(), usuario.getNombre()));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest datos) {
        // Lanza BadCredentialsException (-> 401) si el usuario o la contraseña no coinciden
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(datos.username(), datos.password()));
        Usuario usuario = usuarioRepository.findByUsername(datos.username()).orElseThrow();
        return new AuthResponse(jwtService.generarToken(usuario.getUsername()),
                usuario.getUsername(), usuario.getNombre());
    }
}
