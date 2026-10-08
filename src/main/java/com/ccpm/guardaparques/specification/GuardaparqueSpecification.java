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

        // 1. Filtro por apellido (búsqueda parcial e insensible a mayúsculas)
        if (StringUtils.hasText(apellido)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("apellido")), "%" + apellido.toLowerCase() + "%"));
        }

        // 2. Filtro por nombre
        if (StringUtils.hasText(nombre)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("nombre")), "%" + nombre.toLowerCase() + "%"));
        }

        // 3. Filtro por Departamento
        if (StringUtils.hasText(departamento)) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(cb.lower(root.get("departamento")), departamento.toLowerCase()));
        }

        // 4. Filtro por Parque asignado (Relación FK)
        if (parqueId != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("parque").get("id"), parqueId));
        }

        return spec;
    }
}