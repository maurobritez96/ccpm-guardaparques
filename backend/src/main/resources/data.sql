INSERT INTO parques (id, tipo_parque, nombre, fecha_inauguracion, domicilio, latitud, longitud, cantidad_especies, propietario) VALUES
(1, 'NACIONAL', 'Parque Nacional Iguazú', '1934-10-09', 'Ruta 12 Km 5, Puerto Iguazú', -25.6953, -54.4367, 2500, 'Estado Nacional - APN'),
(2, 'NACIONAL', 'Parque Nacional Campo San Juan', '2018-06-20', 'Ruta Nacional 12, Santa Ana', -27.3650, -55.5920, 1400, 'Estado Nacional - APN'),
(3, 'PROVINCIAL', 'Parque Provincial Urugua-í', '1990-10-04', 'Ruta Provincial 19, Comandante Andresito', -25.8611, -54.1033, 1800, 'Gobierno de Misiones'),
(4, 'PROVINCIAL', 'Parque Provincial Moconá', '1988-06-27', 'Ruta Provincial 2, El Soberbio', -27.1528, -53.8889, 1200, 'Gobierno de Misiones'),
(5, 'PROVINCIAL', 'Parque Provincial Salto Encantado', '1999-04-22', 'Ruta Provincial 220, Salto Encantado', -27.0872, -54.9575, 1100, 'Gobierno de Misiones'),
(6, 'PROVINCIAL', 'Parque Provincial Cruce Caballero', '1995-08-12', 'Ruta Provincial 14, San Pedro', -26.5230, -53.9510, 950, 'Gobierno de Misiones'),
(7, 'PRIVADO', 'Reserva Privada Don Otto', '2005-03-15', 'Paraje Paraíso, El Soberbio', -27.2340, -54.0120, 800, 'Fundación ProYungas / Privado'),
(8, 'PRIVADO', 'Reserva Natural San Jorge (La Cachuera)', '2012-11-10', 'Picada Suecia, Wanda', -25.9680, -54.5710, 850, 'Establecimiento La Cachuera S.A.'),
(9, 'PRIVADO', 'Reserva Natural Karadya', '2015-05-20', 'Puerto Bemberg, Wanda', -25.9810, -54.6120, 700, 'Particular / Privado'),
(10, 'PROVINCIAL', 'Parque Provincial Piñalito', '1996-09-08', 'Ruta Provincial 16, San Antonio', -26.0450, -53.8340, 900, 'Gobierno de Misiones');

INSERT INTO guardaparques (apellido, nombre, dni, titulo, sexo, telefono, email, fecha_nacimiento, departamento, municipio, domicilio, parque_id) VALUES
-- Parque Nacional Iguazú (ID 1) - 4 guardaparques
('Martínez', 'Carlos Eduardo', '30123456', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493757412345', 'carlos.martinez@misiones.gob.ar', '1984-03-15', 'Iguazú', 'Puerto Iguazú', 'Av. Brasil 123', 1),
('Gómez', 'Mariana Soledad', '32987654', 'Licenciada en Conservación', 'FEMENINO', '+5493757456789', 'mariana.gomez@misiones.gob.ar', '1987-08-22', 'Iguazú', 'Puerto Iguazú', 'Calle Las Orquídeas 45', 1),
('Rodríguez', 'Esteban Gabriel', '33456789', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493757488888', 'esteban.rodriguez@apn.gob.ar', '1988-12-04', 'Iguazú', 'Puerto Iguazú', 'B° Las Palmeras Mz 3', 1),
('Fernández', 'Lucía Belén', '36789012', 'Licenciada en Gestión Ambiental', 'FEMENINO', '+5493757499999', 'lucia.fernandez@apn.gob.ar', '1991-05-19', 'Iguazú', 'Puerto Iguazú', 'Av. Victoria Aguirre 780', 1),

-- Parque Nacional Campo San Juan (ID 2) - 2 guardaparques
('Benítez', 'Lucas Daniel', '35111222', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493741411223', 'lucas.benitez@misiones.gob.ar', '1990-11-05', 'Candelaria', 'Santa Ana', 'Calle San Martín 321', 2),
('Acosta', 'Valeria Noelia', '37222333', 'Técnica en Recursos Naturales', 'FEMENINO', '+5493741422334', 'valeria.acosta@apn.gob.ar', '1992-02-14', 'Candelaria', 'Santa Ana', 'B° Centro Cabaña', 2),

-- Parque Provincial Urugua-í (ID 3) - 3 guardaparques
('Silva', 'Diego Martín', '31555666', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493757433445', 'diego.silva@misiones.gob.ar', '1985-07-10', 'General Manuel Belgrano', 'Andresito', 'Ruta 19 Km 10', 3),
('Duarte', 'Carla Yamila', '34888999', 'Licenciada en Biodiversidad', 'FEMENINO', '+5493757455667', 'carla.duarte@misiones.gob.ar', '1989-09-30', 'General Manuel Belgrano', 'Andresito', 'Av. Los Pinos 450', 3),
('Peralta', 'Juan Manuel', '36333444', 'Técnico en Guardaparques', 'MASCULINO', '+5493757477889', 'juan.peralta@misiones.gob.ar', '1991-04-12', 'General Manuel Belgrano', 'Andresito', 'B° Rural s/n', 3),

-- Parque Provincial Moconá (ID 4) - 3 guardaparques
('Rivas', 'Romina Belén', '38444555', 'Técnica en Recursos Naturales', 'FEMENINO', '+5493755498765', 'romina.rivas@misiones.gob.ar', '1994-06-18', 'Guaraní', 'El Soberbio', 'Av. San Martín 890', 4),
('Acuña', 'Jorge Hernán', '33666777', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493755432100', 'jorge.acuna@misiones.gob.ar', '1988-01-30', 'Guaraní', 'El Soberbio', 'Ruta 2 Km 12', 4),
('Mendoza', 'Andrea Soledad', '39111444', 'Licenciada en Gestión Ambiental', 'FEMENINO', '+5493755465432', 'andrea.mendoza@misiones.gob.ar', '1995-10-05', 'Guaraní', 'El Soberbio', 'Barrio Guaray 15', 4),

-- Parque Provincial Salto Encantado (ID 5) - 2 guardaparques
('Medina', 'Pablo Javier', '32444111', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493755411223', 'pablo.medina@misiones.gob.ar', '1986-05-25', 'Cainguás', 'Salto Encantado', 'Av. Las Palmeras 100', 5),
('Soria', 'Natalia Beatriz', '35777888', 'Técnica en Recursos Naturales', 'FEMENINO', '+5493755422334', 'natalia.soria@misiones.gob.ar', '1990-03-19', 'Cainguás', 'Aristóbulo del Valle', 'Calle 9 de Julio 50', 5),

-- Parque Provincial Cruce Caballero (ID 6) - 1 guardaparques
('Giménez', 'Facundo Nahuel', '36888222', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493755488776', 'facundo.gimenez@misiones.gob.ar', '1991-11-28', 'San Pedro', 'San Pedro', 'Ruta Provincial 14 Km 1250', 6),

-- Reserva Privada Don Otto (ID 7) - 2 guardaparques
('Vera', 'Claudio Sebastián', '33222111', 'Técnico en Conservación', 'MASCULINO', '+5493755477889', 'claudio.vera@misiones.gob.ar', '1988-08-14', 'Guaraní', 'El Soberbio', 'Paraje Paraíso', 7),
('Báez', 'Florencia Antonella', '38999111', 'Licenciada en Biología', 'FEMENINO', '+5493755499001', 'florencia.baez@misiones.gob.ar', '1993-12-01', 'Guaraní', 'El Soberbio', 'Colonia Paraíso', 7),

-- Reserva Natural San Jorge / La Cachuera (ID 8) - 1 guardaparques
('Cabral', 'Marcelo Alejandro', '32777333', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493757444556', 'marcelo.cabral@misiones.gob.ar', '1987-02-17', 'General Manuel Belgrano', 'Wanda', 'Picada Suecia', 8),

-- La Reserva Natural Karadya con ID 9 no tiene registros asociados

-- Parque Provincial Piñalito (ID 10) - 2 guardaparques
('Ramírez', 'Sergio David', '31999444', 'Técnico Superior en Guardaparques', 'MASCULINO', '+5493757466778', 'sergio.ramirez@misiones.gob.ar', '1985-09-09', 'San Antonio', 'San Antonio', 'Ruta 16 Km 8', 10),
('Villalba', 'Romina Anahí', '37444222', 'Técnica en Recursos Naturales', 'FEMENINO', '+5493757488990', 'romina.villalba@misiones.gob.ar', '1992-07-21', 'San Antonio', 'San Antonio', 'B° San Juan', 10);


-- Sincronizar secuencia de parques (asumiendo que la secuencia se llama parques_id_seq)
SELECT setval('parques_id_seq', (SELECT MAX(id) FROM parques));

-- Sincronizar secuencia de guardaparques (asumiendo que la secuencia se llama guardaparques_id_seq)
SELECT setval('guardaparques_id_seq', (SELECT MAX(id) FROM guardaparques));