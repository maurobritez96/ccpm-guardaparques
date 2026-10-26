package com.ccpm.guardaparques.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;

@Service
public class FileStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    public String guardarArchivo(MultipartFile archivo) {
        if (archivo == null || archivo.isEmpty()) {
            return null;
        }

        // Validar que el archivo sea estrictamente una imagen
        String contentType = archivo.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Solo se permiten archivos de imagen válidos (PNG, JPG, JPEG, etc.)");
        }

        try {
            Path directorioPath = Paths.get(uploadDir);
            if (!Files.exists(directorioPath)) {
                Files.createDirectories(directorioPath);
            }

            String nombreOriginal = archivo.getOriginalFilename();
            String extension = "";
            if (nombreOriginal != null && nombreOriginal.contains(".")) {
                extension = nombreOriginal.substring(nombreOriginal.lastIndexOf("."));
            }
            String nombreUnico = UUID.randomUUID().toString() + extension;

            Path rutaDestino = directorioPath.resolve(nombreUnico);
            Files.copy(archivo.getInputStream(), rutaDestino, StandardCopyOption.REPLACE_EXISTING);

            return nombreUnico;
        } catch (IOException e) {
            throw new RuntimeException("Error al almacenar el archivo de imagen", e);
        }
    }
}