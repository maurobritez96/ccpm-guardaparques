-- Creación de parques
INSERT INTO parques (tipo_parque, nombre, fecha_inauguracion, domicilio, latitud, longitud, cantidad_especies, propietario)
VALUES
('NACIONAL', 'Parque Nacional Iguazú', '1934-10-09', 'Ruta 12 Km 5, Puerto Iguazú', -25.6953, -54.4367, 2500, 'Estado Nacional - APN'),
('PROVINCIAL', 'Parque Provincial Urugua-í', '1990-10-04', 'Ruta Provincial 19, General Manuel Belgrano', -25.8611, -54.1033, 1800, 'Gobierno de Misiones'),
('PROVINCIAL', 'Parque Provincial Moconá', '1988-06-27', 'Ruta Provincial 2, El Soberbio', -27.1528, -53.8889, 1200, 'Gobierno de Misiones');

-- Asociación de parques a los guardaparques
INSERT INTO guardaparques (apellido, nombre, dni, titulo, sexo, telefono, email, fecha_nacimiento, departamento, municipio, domicilio, parque_id)
VALUES
('Martínez', 'Carlos Eduardo', '30123456', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493757412345', 'carlos.martinez@misiones.gob.ar', '1984-03-15', 'Iguazú', 'Puerto Iguazú', 'Av. Brasil 123', 1),
('Gómez', 'Mariana Soledad', '32987654', 'Licenciada en Conservación', 'FEMENINO', '+5493757456789', 'mariana.gomez@misiones.gob.ar', '1987-08-22', 'Iguazú', 'Puerto Iguazú', 'Calle Las Orquídeas 45', 1),
('Benítez', 'Lucas Daniel', '35111222', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493741411223', 'lucas.benitez@misiones.gob.ar', '1990-11-05', 'General Manuel Belgrano', 'Andresito', 'Barrio Obrero B° 12', 2),
('Rivas', 'Romina Belén', '38444555', 'Técnica en Recursos Naturales', 'FEMENINO', '+5493755498765', 'romina.rivas@misiones.gob.ar', '1994-06-18', 'Guaraní', 'El Soberbio', 'Av. San Martín 890', 3),
('Acuña', 'Jorge Hernán', '33666777', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493755432100', 'jorge.acuna@misiones.gob.ar', '1988-01-30', 'Guaraní', 'El Soberbio', 'Ruta 2 Km 12', 3);