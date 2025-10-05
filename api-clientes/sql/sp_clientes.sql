-- Stored Procedures para tabla `clientes` en `api_db`
USE api_db;

DROP PROCEDURE IF EXISTS sp_clientes_crear;
DELIMITER $$
CREATE PROCEDURE sp_clientes_crear(
  IN p_nombre   VARCHAR(80),
  IN p_apellido VARCHAR(80),
  IN p_edad     TINYINT UNSIGNED,
  IN p_dpi      CHAR(13)
)
BEGIN
  IF LENGTH(p_dpi) <> 13 OR p_dpi REGEXP '^[0-9]{13}$' = 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'DPI inválido: debe tener 13 dígitos';
  END IF;
  IF p_edad > 120 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Edad inválida (0-120)';
  END IF;
  INSERT INTO clientes (nombre, apellido, edad, dpi)
  VALUES (p_nombre, p_apellido, p_edad, p_dpi);
  SELECT LAST_INSERT_ID() AS id;
END $$
DELIMITER ;

DROP PROCEDURE IF EXISTS sp_clientes_listar;
DELIMITER $$
CREATE PROCEDURE sp_clientes_listar()
BEGIN
  SELECT id, nombre, apellido, edad, dpi
  FROM clientes
  ORDER BY id DESC;
END $$
DELIMITER ;

DROP PROCEDURE IF EXISTS sp_clientes_obtener;
DELIMITER $$
CREATE PROCEDURE sp_clientes_obtener(IN p_id INT UNSIGNED)
BEGIN
  SELECT id, nombre, apellido, edad, dpi
  FROM clientes
  WHERE id = p_id;
END $$
DELIMITER ;

DROP PROCEDURE IF EXISTS sp_clientes_actualizar;
DELIMITER $$
CREATE PROCEDURE sp_clientes_actualizar(
  IN p_id       INT UNSIGNED,
  IN p_nombre   VARCHAR(80),
  IN p_apellido VARCHAR(80),
  IN p_edad     TINYINT UNSIGNED,
  IN p_dpi      CHAR(13)
)
BEGIN
  IF LENGTH(p_dpi) <> 13 OR p_dpi REGEXP '^[0-9]{13}$' = 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'DPI inválido: debe tener 13 dígitos';
  END IF;
  IF p_edad > 120 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Edad inválida (0-120)';
  END IF;

  UPDATE clientes
  SET nombre = p_nombre,
      apellido = p_apellido,
      edad = p_edad,
      dpi = p_dpi
  WHERE id = p_id;

  SELECT ROW_COUNT() AS afectadas;
END $$
DELIMITER ;

DROP PROCEDURE IF EXISTS sp_clientes_eliminar;
DELIMITER $$
CREATE PROCEDURE sp_clientes_eliminar(IN p_id INT UNSIGNED)
BEGIN
  DELETE FROM clientes WHERE id = p_id;
  SELECT ROW_COUNT() AS afectadas;
END $$
DELIMITER ;
