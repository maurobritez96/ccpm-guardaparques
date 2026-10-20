package com.ccpm.guardaparques.specification;

import com.ccpm.guardaparques.model.Guardaparque;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

public class GuardaparqueSpecification {

    public static Specification<Guardaparque> conFiltros(
            String apellido,
            String nombre,
            String departamento,
            Long parqueId) {

        Specification<Guardaparque> spec = Specification.where(null);

        // Filtro por apellido (búsqueda parcial e insensible a mayúsculas)
        if (StringUtils.hasText(apellido)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("apellido")), "%" + apellido.toLowerCase() + "%"));
        }

        // Filtro por nombre
        if (StringUtils.hasText(nombre)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("nombre")), "%" + nombre.toLowerCase() + "%"));
        }

        // Filtro por Departamento
        if (StringUtils.hasText(departamento)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("departamento")), "%" + departamento.toLowerCase() + "%"));
        }

        // Filtro por Parque asignado
        if (parqueId != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("parque").get("id"), parqueId));
        }

        return spec;
    }
}