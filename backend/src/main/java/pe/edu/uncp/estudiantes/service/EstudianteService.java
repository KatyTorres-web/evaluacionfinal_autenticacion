package pe.edu.uncp.estudiantes.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.edu.uncp.estudiantes.dto.EstudianteRequest;
import pe.edu.uncp.estudiantes.entity.Estudiante;
import pe.edu.uncp.estudiantes.exception.ConflictoException;
import pe.edu.uncp.estudiantes.exception.NoEncontradoException;
import pe.edu.uncp.estudiantes.repository.EstudianteRepository;

/** Lógica del CRUD de estudiantes (valida que código, DNI y correo no se repitan). */
@Service
public class EstudianteService {

    private final EstudianteRepository repository;

    public EstudianteService(EstudianteRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Estudiante> listar() {
        return repository.findAll(Sort.by("apellidos", "nombres"));
    }

    @Transactional
    public Estudiante crear(EstudianteRequest datos) {
        if (repository.existsByCodigo(datos.codigo())) throw new ConflictoException("El código ya está registrado");
        if (repository.existsByDni(datos.dni())) throw new ConflictoException("El DNI ya está registrado");
        if (repository.existsByCorreoElectronico(datos.correoElectronico()))
            throw new ConflictoException("El correo electrónico ya está registrado");
        Estudiante estudiante = new Estudiante();
        copiar(datos, estudiante);
        return repository.save(estudiante);
    }

    @Transactional
    public Estudiante actualizar(Long id, EstudianteRequest datos) {
        Estudiante estudiante = repository.findById(id)
                .orElseThrow(() -> new NoEncontradoException("No existe el estudiante con id " + id));
        if (repository.existsByCodigoAndIdNot(datos.codigo(), id)) throw new ConflictoException("El código ya está registrado");
        if (repository.existsByDniAndIdNot(datos.dni(), id)) throw new ConflictoException("El DNI ya está registrado");
        if (repository.existsByCorreoElectronicoAndIdNot(datos.correoElectronico(), id))
            throw new ConflictoException("El correo electrónico ya está registrado");
        copiar(datos, estudiante);
        return repository.save(estudiante);
    }

    @Transactional
    public void eliminar(Long id) {
        if (!repository.existsById(id)) throw new NoEncontradoException("No existe el estudiante con id " + id);
        repository.deleteById(id);
    }

    private void copiar(EstudianteRequest datos, Estudiante e) {
        e.setCodigo(datos.codigo().trim());
        e.setDni(datos.dni().trim());
        e.setNombres(datos.nombres().trim());
        e.setApellidos(datos.apellidos().trim());
        e.setCorreoElectronico(datos.correoElectronico().trim().toLowerCase());
        e.setCarreraProfesional(datos.carreraProfesional().trim());
    }
}
