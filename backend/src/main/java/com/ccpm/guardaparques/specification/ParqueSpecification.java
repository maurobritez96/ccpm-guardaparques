package com.ccpm.guardaparques.specification;

import com.ccpm.guardaparques.model.Parque;
import com.ccpm.guardaparques.model.TipoParque;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

public class ParqueSpecification {

    public static Specification<Parque> conFiltros(String nombre, TipoParque tipoParque, String propietario) {
        Specification<Parque> spec = Specification.where(null);

        if (StringUtils.hasText(nombre)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("nombre")), "%" + nombre.toLowerCase() + "%"));
        }

        if (tipoParque != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("tipoParque"), tipoParque));
        }

        if (StringUtils.hasText(propietario)) {
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("propietario")), "%" + propietario.toLowerCase() + "%"));
        }

        return spec;
    }
}