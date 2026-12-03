/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.20-12.3.3-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: yugioh_academy
-- ------------------------------------------------------
-- Server version	12.3.3-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `carta`
--

DROP TABLE IF EXISTS `carta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `carta` (
  `id_carta` int(11) NOT NULL AUTO_INCREMENT,
  `id_tipo` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `atributo` varchar(30) DEFAULT NULL,
  `tipo_monstruo` varchar(80) DEFAULT NULL,
  `nivel` int(11) DEFAULT NULL,
  `atk` int(11) DEFAULT NULL,
  `def` int(11) DEFAULT NULL,
  `url_imagen` varchar(500) DEFAULT NULL,
  `id_usuario` bigint(20) NOT NULL,
  PRIMARY KEY (`id_carta`),
  KEY `fk_carta_tipo` (`id_tipo`),
  KEY `fk_carta_usuario` (`id_usuario`),
  CONSTRAINT `fk_carta_tipo` FOREIGN KEY (`id_tipo`) REFERENCES `tipo_carta` (`id_tipo`),
  CONSTRAINT `fk_carta_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id_usuario`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=58 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `carta` WRITE;
/*!40000 ALTER TABLE `carta` DISABLE KEYS */;
INSERT INTO `carta` VALUES
(1,1,'Mago Oscuro ','El mago definitivo en cuanto al ataque y la defensa.','OSCURIDAD','Lanzador de Conjuros',7,2500,2100,'https://images.ygoprodeck.com/images/cards/46986414.jpg',1),
(2,1,'Dragón Blanco de Ojos Azules','Un poderoso dragón con gran capacidad de ataque.','LUZ','Dragón',8,3000,2500,'https://images.ygoprodeck.com/images/cards/89631139.jpg',1),
(3,2,'Agujero Oscuro','Destruye todos los monstruos en el campo.',NULL,NULL,NULL,NULL,NULL,'https://images.ygoprodeck.com/images/cards/53129443.jpg',1),
(4,3,'Cilindro Mágico','Niega un ataque y devuelve daño al adversario.',NULL,NULL,NULL,NULL,NULL,'https://images.ygoprodeck.com/images/cards/62279055.jpg',1),
(5,1,'Dragón Sincro Ala de Cristal','Un poderoso dragón Sincro capaz de anular efectos de cartas y protegerse de los ataques enemigos.','VIENTO','[ Dragón / Sincronía / Efecto ]',8,3000,2500,'https://s3.duellinksmeta.com/cards/60c2b3aaa0e24f2d54a51a9c_w360.webp',1),
(6,1,'Jupiter the Power Patron of Destruction','Júpiter, el Patrón del Poder de la Destrucción, es una poderosa entidad divina que representa la fuerza devastadora y la autoridad absoluta.','VIENTO','[ Machine / Xyz / Effect ]',10,3500,2500,'https://s3.duellinksmeta.com/cards/686f8fcd3e91f06768f047ac_w360.webp',1),
(7,1,'Ash Blossom & Joyous Spring','Puede descartar esta carta para responder a determinados efectos del adversario.','FUEGO','[ Zombie / Tuner / Effect ]',3,0,1800,'https://s3.duellinksmeta.com/cards/60c2b3a9a0e24f2d54a515b1_w200.webp',1),
(8,2,'Raigeki','Destruye todos los monstruos que controla tu oponente.',NULL,'[Magia Normal]',NULL,NULL,NULL,'https://s3.duellinksmeta.com/cards/60c2b3aca0e24f2d54a5328d_w200.webp',1),
(9,3,'Mirror Force','Cuando un monstruo del oponente declara un ataque: destruye todos los monstruos de tu oponente en Posición de Ataque.',NULL,'[Trampa Normal]',NULL,NULL,NULL,'https://s3.duellinksmeta.com/cards/60c2b3aba0e24f2d54a52cb2_w200.webp',1),
(10,1,'Angel Del Caos','Funciona como un excelente recurso para ir en segundo turno gracias a su destierro, encajando en diversos arquetipos de LUZ y OSCURIDAD.','OSCURIDAD','[ Demonio / Sincronía / Efecto ]',10,3500,2800,'https://s3.duellinksmeta.com/cards/63b580b1ba9f3a0068c62057_w200.webp',1),
(11,1,'Varudras, el portador definitivo del fin de los tiempos','Su capacidad de destruir cartas sin necesidad de hacer objetivo esquiva las protecciones comunes de muchos monstruos del oponente.','Oscuridad','[ Wyrm / Xyz / Effect ]',10,3000,3000,'https://s3.duellinksmeta.com/cards/65afafadc0703ea9d028c193_w200.webp',1),
(14,1,'Vidolium, el Poder Inestable, Patrón de la Unidad','Vidolium, el Poder Inestable, Patrón de la Unidad es una entidad de poder extraordinario cuya energía cambia constantemente, convirtiéndolo en una fuerza difícil de controlar y predecir.','OSCURIDAD','[ Hada / Péndulo / Efecto ]',12,5000,0,'https://s3.duellinksmeta.com/cards/696245a2101885d4c40e9c91_w200.webp',1),
(18,2,'Elfnotes: Welcome Home','Es una magia continua que protege de la destrucción por efectos al monstruo ubicado en tu Zona de Monstruos Principal central, permitiendo además mandar 1 monstruo de tu mano o campo al Cementerio para Invocar de Modo Especial desde tu Deck 1 monstruo \"Elfnote\" con un Atributo original diferent','','Magia Continua',0,0,0,'https://s3.duellinksmeta.com/cards/68e8d7281f4a0fd922492a44_w200.webp',1),
(27,1,'Earthbound Prisoner Stone Sweeper','','OSCURIDAD','[ Fiend / Effect ]',5,1600,1600,'https://s3.duellinksmeta.com/cards/645b57c9e24dc4d749515c51_w100.webp',5),
(29,1,'Mulcharmy Fuwalos','Su función principal es ser una hand trap (trampa de mano) diseñada para frenar al oponente o generar una ventaja masiva de cartas al ir segundo','VIENTO','[ Bestia Alada / Efecto ]',4,100,600,'https://s3.duellinksmeta.com/cards/668e7b81f41bde5827d1a22d_w100.webp',2),
(55,3,'Infinite Impermanence','Su función principal es negar los efectos de un monstruo del oponente y, adicionalmente, anular magias o trampas en su misma columna si fue activada tras haber sido colocada','','[Trampa, Normal]',0,0,0,'https://s3.duellinksmeta.com/cards/60c2b3aba0e24f2d54a5272e_w200.webp',10);
/*!40000 ALTER TABLE `carta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `carta_estrategia`
--

DROP TABLE IF EXISTS `carta_estrategia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `carta_estrategia` (
  `id_carta` int(11) NOT NULL,
  `id_estrategia` int(11) NOT NULL,
  `utilidad` text DEFAULT NULL,
  `contexto` text DEFAULT NULL,
  PRIMARY KEY (`id_carta`,`id_estrategia`),
  KEY `fk_ce_estrategia` (`id_estrategia`),
  CONSTRAINT `fk_ce_carta` FOREIGN KEY (`id_carta`) REFERENCES `carta` (`id_carta`),
  CONSTRAINT `fk_ce_estrategia` FOREIGN KEY (`id_estrategia`) REFERENCES `estrategia` (`id_estrategia`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carta_estrategia`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `carta_estrategia` WRITE;
/*!40000 ALTER TABLE `carta_estrategia` DISABLE KEYS */;
INSERT INTO `carta_estrategia` VALUES
(1,1,'Puede participar en estrategias ofensivas.','Combinaciones que permiten realizar grandes cantidades de daño.'),
(2,1,'Aporta un elevado valor de ataque.','Puede utilizarse para presionar al adversario.');
/*!40000 ALTER TABLE `carta_estrategia` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `carta_invocacion`
--

DROP TABLE IF EXISTS `carta_invocacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `carta_invocacion` (
  `id_carta` int(11) NOT NULL,
  `id_invocacion` int(11) NOT NULL,
  `observaciones` text DEFAULT NULL,
  PRIMARY KEY (`id_carta`,`id_invocacion`),
  KEY `fk_ci_invocacion` (`id_invocacion`),
  CONSTRAINT `fk_ci_carta` FOREIGN KEY (`id_carta`) REFERENCES `carta` (`id_carta`),
  CONSTRAINT `fk_ci_invocacion` FOREIGN KEY (`id_invocacion`) REFERENCES `tipo_invocacion` (`id_invocacion`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carta_invocacion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `carta_invocacion` WRITE;
/*!40000 ALTER TABLE `carta_invocacion` DISABLE KEYS */;
INSERT INTO `carta_invocacion` VALUES
(1,1,'El Mago Oscuro puede ser invocado de forma normal mediante sacrificios.'),
(2,1,'El Dragón Blanco de Ojos Azules requiere dos sacrificios para su invocación normal.'),
(5,3,'1 Cantante + 1 o más Monstrus Sincronia no Cantante'),
(6,4,'reunir 3 monstruos Level 10 o usar 1 monstruo equipado con 3 o más Cartas de Equipo'),
(10,3,'debes realizar una Invocación por Sincronía de Nivel 10 usando 1 Cantante + 1 o más monstruos que no sean Cantantes de LUZ u OSCURIDAD'),
(11,4,'debes realizar una Invocación Xyz usando 2 o más monstruos de Nivel 10.'),
(14,5,'debes Invocarlo de Modo Especial (desde tu Deck Extra boca arriba o Cementerio) devolviendo al Deck Extra 3 monstruos (1 de Fusión, 1 de Sincronía y 1 Xyz) desde tu Campo boca arriba y/o Cementerio');
/*!40000 ALTER TABLE `carta_invocacion` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `estrategia`
--

DROP TABLE IF EXISTS `estrategia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `estrategia` (
  `id_estrategia` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `categoria` varchar(50) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `ventajas` text DEFAULT NULL,
  `limitaciones` text DEFAULT NULL,
  PRIMARY KEY (`id_estrategia`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `estrategia`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `estrategia` WRITE;
/*!40000 ALTER TABLE `estrategia` DISABLE KEYS */;
INSERT INTO `estrategia` VALUES
(1,'OTK','Ofensiva','Estrategia para ganar el duelo reduciendo todos los puntos de vida del adversario en un turno.','Permite conseguir victorias rápidas.','Requiere preparar una combinación de cartas.'),
(2,'FTK','Ofensiva','Estrategia para ganar el duelo durante el primer turno, antes de que el adversario pueda jugar.','Puede finalizar el duelo inmediatamente.','Depende de conseguir una combinación específica de cartas.');
/*!40000 ALTER TABLE `estrategia` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `regla`
--

DROP TABLE IF EXISTS `regla`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `regla` (
  `id_regla` int(11) NOT NULL AUTO_INCREMENT,
  `titulo` varchar(150) NOT NULL,
  `categoria` varchar(80) DEFAULT NULL,
  `contenido` text DEFAULT NULL,
  `ejemplo` text DEFAULT NULL,
  `fuente` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id_regla`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `regla`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `regla` WRITE;
/*!40000 ALTER TABLE `regla` DISABLE KEYS */;
INSERT INTO `regla` VALUES
(1,'Puntos de vida','Reglas generales','Cada jugador comienza normalmente el duelo con 8000 puntos de vida.','Un jugador pierde cuando sus puntos de vida llegan a cero.','Reglas oficiales de Yu-Gi-Oh!'),
(2,'Invocación normal','Invocaciones','Normalmente cada jugador puede realizar una invocación normal o colocación normal por turno.','Invocar un monstruo desde la mano durante la fase principal.','Reglas oficiales de Yu-Gi-Oh!');
/*!40000 ALTER TABLE `regla` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `tipo_carta`
--

DROP TABLE IF EXISTS `tipo_carta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipo_carta` (
  `id_tipo` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id_tipo`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipo_carta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `tipo_carta` WRITE;
/*!40000 ALTER TABLE `tipo_carta` DISABLE KEYS */;
INSERT INTO `tipo_carta` VALUES
(1,'Monstruo','Cartas de monstruo que participan en los duelos.'),
(2,'Magica','Cartas que permiten activar efectos especiales.'),
(3,'Trampa','Cartas que permiten responder a las acciones del adversario.');
/*!40000 ALTER TABLE `tipo_carta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `tipo_invocacion`
--

DROP TABLE IF EXISTS `tipo_invocacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipo_invocacion` (
  `id_invocacion` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(80) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `requisitos` text DEFAULT NULL,
  PRIMARY KEY (`id_invocacion`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipo_invocacion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `tipo_invocacion` WRITE;
/*!40000 ALTER TABLE `tipo_invocacion` DISABLE KEYS */;
INSERT INTO `tipo_invocacion` VALUES
(1,'Normal','Invocación normal de un monstruo.','Realizar una invocación normal durante el turno.'),
(2,'Fusión','Invocación mediante materiales de fusión.','Utilizar los materiales requeridos y un método de fusión.'),
(3,'Sincronía','Invocación mediante monstruos Cantantes y no Cantantes.','La suma de los niveles debe coincidir con el nivel del monstruo.'),
(4,'Xyz','Invocación mediante monstruos del mismo nivel.','Utilizar monstruos con el mismo nivel como materiales.'),
(5,'Péndulo','Permite invocar simultáneamente varios monstruos desde la mano y, si se cumplen las condiciones, desde el Deck Extra.','Tener dos cartas Péndulo en las Zonas de Péndulo con escalas adecuadas para los niveles de los monstruos que se desean invocar.');
/*!40000 ALTER TABLE `tipo_invocacion` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id_usuario` bigint(20) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(150) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `fecha_registro` timestamp NULL DEFAULT current_timestamp(),
  `activo` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `correo` (`correo`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES
(1,'Usuario Prueba','prueba@yugiohacademy.com','$2a$10$GCXwgaNFeDF1tl0w15DBieHfWLG9xE/l2itbPIjHVqBvtVkRFO4wy','2026-11-04 18:56:00',1),
(2,'Usuario Android','android@yugiohacademy.com','$2a$10$fWjK7VHZLw1MysebS0xnsurOOV5WAySPwyT3LCIP/PHR2EaEQPn86','2026-11-10 17:15:36',1),
(3,'tete','tete@gmail.com','$2a$10$xUqpv7tFKSrC7mLZaCd.YOOsj9Ure68vUtOjtaksEBv0fTb2cYOtC','2026-11-13 15:38:32',1),
(4,'tera','tera@gmail.com','$2a$10$3ox0xKfdGC6Dj3IzmT.qceCUMzQpdveFBVWhsO.L3MW2gbmGw9IYy','2026-11-13 15:41:31',1),
(5,'demonio','demonio@gmail.com','$2a$10$8.oIpOGyz9VieNL0NJ5Rn.39fAkCq6HwmeRoUjQTkJjW63HzaEHYG','2026-11-13 18:09:16',1),
(6,'te@gmail.com','te@gmail.com','$2a$10$21ei.VCcWZRJVZ3yJ5JuWeZRkN21wCahIhSU5hti.hZWHcP2HwXwS','2026-11-13 18:13:35',1),
(7,'ty','ty@gmail.com','$2a$10$Gk8vjzo/vbn6VC5PZtcS5.KINYECk3U9OWdxAlJW5tznnasxLe7Hq','2026-11-13 18:20:48',1),
(8,'slafer','slafer@gmail.com','$2a$10$zxIiJWR.iduauV0hb/mjd.ccjYiA0ZMeo6FKSeYJNbOP7t2cJu8OG','2026-11-16 15:12:30',1),
(9,'obelis','obelis@gmail.com','$2a$10$R6.1WQWwz6W5UzKIwcV3/eQzCy21ZnIWJRK.6H7qhpeBQi2rrF1Bu','2026-11-16 15:14:19',1),
(10,'martiz','m@gmail.com','$2a$10$nonErmCT4jJwDUwTIY0epeC9GtYkxCF.Ox0TqSy4/xReFU1fIoKZe','2026-12-03 18:02:28',1);
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-12-03 18:42:57
