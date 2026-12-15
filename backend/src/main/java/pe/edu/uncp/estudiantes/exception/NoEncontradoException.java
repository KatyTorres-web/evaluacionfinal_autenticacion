package pe.edu.uncp.estudiantes.exception;

/** Recurso inexistente: responde 404. */
public class NoEncontradoException extends RuntimeException {
    public NoEncontradoException(String mensaje) {
        super(mensaje);
    }
}
