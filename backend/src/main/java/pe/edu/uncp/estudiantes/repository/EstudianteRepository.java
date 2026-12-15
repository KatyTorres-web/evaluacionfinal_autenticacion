package pe.edu.uncp.estudiantes.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.uncp.estudiantes.entity.Estudiante;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    boolean existsByCodigo(String codigo);
    boolean existsByDni(String dni);
    boolean existsByCorreoElectronico(String correoElectronico);

    boolean existsByCodigoAndIdNot(String codigo, Long id);
    boolean existsByDniAndIdNot(String dni, Long id);
    boolean existsByCorreoElectronicoAndIdNot(String correoElectronico, Long id);
}
