package pe.edu.uncp.estudiantes.dto;

/** Respuesta de /login y /register: el token JWT y los datos básicos del usuario. */
public record AuthResponse(String token, String tipo, String username, String nombre) {

    public AuthResponse(String token, String username, String nombre) {
        this(token, "Bearer", username, nombre);
    }
}
