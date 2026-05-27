package com.uam.springboot.manager.app.mapper.catalogos;

import com.uam.springboot.manager.app.dto.catalogos.requestDTOs.UsuarioRequestDTO;
import com.uam.springboot.manager.app.model.catalogos.Usuario;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.util.Collections;

import static org.assertj.core.api.Assertions.assertThat;

class UsuarioMapperTest {

    private final UsuarioMapper mapper = Mappers.getMapper(UsuarioMapper.class);

    @Test
    void toEntityMapsPasswordIntoPasswordHash() {
        UsuarioRequestDTO dto = new UsuarioRequestDTO(
                "admin@uamv.edu.ni",
                "secret123",
                "Admin",
                Collections.emptySet()
        );

        Usuario entity = mapper.toEntity(dto);

        assertThat(entity.getPasswordHash()).isEqualTo("secret123");
    }
}
