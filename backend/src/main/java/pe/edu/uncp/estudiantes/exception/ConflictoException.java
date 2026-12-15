package pe.edu.uncp.estudiantes.exception;

/** Dato duplicado (usuario, código, DNI o correo): responde 409. */
public class ConflictoException extends RuntimeException {
    public ConflictoException(String mensaje) {
        super(mensaje);
    }
}
