-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
<<<<<<< HEAD
-- Generation Time: Jul 09, 2023 at 10:56 AM
-- Server version: 10.4.27-MariaDB
-- PHP Version: 8.0.25
=======
-- Generation Time: Jul 10, 2023 at 09:20 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4
>>>>>>> af4734df54b58ebe3d2b8ae303c3f381d180ca04

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hemmxdb`
--

-- --------------------------------------------------------

--
-- Table structure for table `about_us`
--

CREATE TABLE `about_us` (
  `id` tinyint(1) NOT NULL,
  `description` varchar(1000) NOT NULL,
  `image` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_us`
--

INSERT INTO `about_us` (`id`, `description`, `image`) VALUES
(1, '<p><strong>HEMMX Programming Academy</strong>&nbsp;in Egypt is dedicated to working in partnership with parents and students to provide a world-class teaching and learning environment to develop students as creative programmers ready for the present and future.<br><br>Our vision is to prepare&nbsp;<strong>professional young programmers&nbsp;</strong>up to the market level!<br>We cooperate with leading&nbsp;<code>software</code>&nbsp;and training companies to create simplified curriculum.<br><br>Our mission is to discover the abilities and potential of future generations, as well as erasing ignorance about programming.<br><br>HEMMX started mid 2017 and was able to successfully organize many programming programs.<br><br>The fruit of this was a large number of successful students, who had high hopes in their eyes for a bright future in which their ambitions would be realized.</p>', '1914ece0-aa2f-11ed-9952-2767c4a619e5.jpeg');

-- --------------------------------------------------------

--
-- Table structure for table `account`
--

CREATE TABLE `account` (
  `ID` tinyint(126) NOT NULL,
  `username` mediumtext NOT NULL,
  `password` mediumtext NOT NULL,
  `email` mediumtext NOT NULL,
  `name` mediumtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `achievements`
--

CREATE TABLE `achievements` (
  `id` smallint(10) NOT NULL,
  `title` char(50) NOT NULL,
  `description` varchar(500) NOT NULL,
  `img` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`img`)),
  `type` char(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `achievements`
--

INSERT INTO `achievements` (`id`, `title`, `description`, `img`, `type`) VALUES
(1, 'TAJAN - GREAT DAY', '', '{\"data\":[\"2f0215d0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f023ce0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f023ce1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f0263f0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f0263f1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f02b210-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f02b211-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f02d920-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f030030-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f032740-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(2, 'ALGHAD ELMOSHREK - AWESOME DAY', '', '{\"data\":[\"4f96d830-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f96d831-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f96ff40-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f972650-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f974d60-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f974d61-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f974d62-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f977470-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f979b80-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f979b81-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(3, 'ALKASHAFA - FANTASTIC DAY', '', '{\"data\":[\"67c3f640-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c3f641-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c3f642-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c41d50-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c41d51-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c44460-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c46b70-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c46b71-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c49280-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c4b990-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(4, 'MAADI LIBRARY - AMAZING DAY', '', '{\"data\":[\"84cd20e0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f2-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f3-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f4-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd9610-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd9611-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd9612-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(5, 'MERSAL - LOVELY DAY', '', '{\"data\":[\"abe229f0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe229f1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe25100-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe27810-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe27811-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f20-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f21-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f23-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(6, 'MOKAOLLLN - EXCITING DAY', '', '{\"data\":[\"c1479c81-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c147eaa0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c147eaa1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14811b0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14811b1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14838c0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14838c1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14838c2-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1485fd0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1485fd1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1485fd2-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14886e0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14886e1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14886e2-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(7, 'ORCE', 'The tournament includes four competitions for robot programming and design, which are:\r\n1- Sumo Sumo\r\n2- Trace a line Trace a line\r\n3- Collect the balls the balls\r\n4- Open Open Competition\r\nThe Egyptian Open Robot Championship qualifies the participating teams to participate in the annual Arab Open Robot Championship, which is held every year in one of the Arab countries.', '{\"data\":[\"ed194670-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed194671-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed196d80-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed199490-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed19bba0-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed1b6950-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed1b6951-a6ed-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition'),
(8, 'FIRST LEGO LEAGUE', 'FIRST LEGO League guides youth through STEM learning and exploration at an early age. From Discover, to Explore, and then to Challenge, students will understand the basics of STEM and apply their skills in an exciting competition while building habits of learning, confidence, and teamwork skills along the way.', '{\"data\":[\"120e55b0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120e7cc0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120e7cc1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120ea3d0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120ecae0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120ecae1-a6ee-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition'),
(9, 'MINESWEEPER', 'Minesweepers is an international robotic competition on humanitarian demining that aims at motivating researchers and developers to work on innovative solutions for this serious problem.\r\n', '{\"data\":[\"1faf1ab0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf41c0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf41c1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf68d0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf68d1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf8fe0-a6ee-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition'),
(10, 'VEX', 'All students are natural scientists and engineers. They love to question, tinker, experiment and play. VEX competitions foster these skills and capitalize on the motivational effects of competitions and robotics to help all students create an identity as a STEM learner. VEX competitions are also a great way to expose students to valuable soft skills like communication, collaboration and time-management in a fun and authentic way. The VEX Robotics competition prepares students to become future in', '{\"data\":[\"2f4bafb0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bd6c0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bd6c1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bd6c2-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bfdd0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bfdd1-a6ee-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition');

-- --------------------------------------------------------

--
<<<<<<< HEAD
-- Table structure for table `applications`
--

CREATE TABLE `applications` (
  `id` int(11) NOT NULL,
  `name` varchar(40) NOT NULL,
  `email` varchar(60) NOT NULL,
  `age` int(11) NOT NULL,
  `number` int(20) NOT NULL,
  `cv` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `applications`
--

INSERT INTO `applications` (`id`, `name`, `email`, `age`, `number`, `cv`) VALUES
(1, 'hkfdbj', ';isflhdzk.chnlk.fd', 973, 55, ''),
(2, 'hkfdbj', ';isflhdzk.chnlk.fd', 973, 55, ''),
(3, 'jksfdn,mc', 'vsdmhbc,', 545, 354354, 'jkfdvhnj,nfdkc'),
(4, 'jksfdn,mc', 'vsdmhbc,', 545, 354354, 'jkfdvhnj,nfdkc'),
(5, 'kgjgh', 'vsdmhbc,', 3544, 5454354, 'ugkjghkjl'),
(6, 'kgjgh', 'vsdmhbc,', 3544, 5454354, 'ugkjghkjl'),
(7, 'dasd', 'asdas', 0, 0, '{\"data\":[\"6d68d1b0-1e35-11ee-9da1-657fbf3d66cf.sql\"]}');
=======
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `email` varchar(200) NOT NULL,
  `password` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `name`, `email`, `password`) VALUES
(4, 'Omar', 'omarabbas2005@gmail.com', '$2b$10$Cwjo228dyjpPRYrkdUtxWeNvL8xP22Xu6TcssI07w0A');
>>>>>>> af4734df54b58ebe3d2b8ae303c3f381d180ca04

-- --------------------------------------------------------

--
-- Table structure for table `branches`
--

CREATE TABLE `branches` (
  `ID` tinyint(126) NOT NULL,
  `address` mediumtext NOT NULL,
  `phone_number` tinyint(126) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contact`
--

CREATE TABLE `contact` (
  `country` mediumtext NOT NULL,
  `city` mediumtext NOT NULL,
  `address` mediumtext NOT NULL,
  `phone_number` tinyint(126) NOT NULL,
  `email` mediumtext NOT NULL,
  `facebook` mediumtext NOT NULL,
  `twitter` mediumtext NOT NULL,
  `instagram` mediumtext NOT NULL,
  `linkedin` mediumtext NOT NULL,
  `skype` mediumint(9) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` int(11) NOT NULL,
  `image` mediumtext NOT NULL,
  `category_id` smallint(20) NOT NULL,
  `price` smallint(255) NOT NULL,
  `course_name` char(254) NOT NULL,
  `description` mediumtext NOT NULL,
  `date` date NOT NULL DEFAULT current_timestamp(),
  `instructor_id` int(11) NOT NULL,
  `users` smallint(255) DEFAULT NULL,
  `likes` smallint(255) DEFAULT NULL,
  `available_seats` smallint(255) DEFAULT NULL,
  `schedule` mediumtext DEFAULT NULL,
  `sessions` int(11) NOT NULL,
  `hours` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `image`, `category_id`, `price`, `course_name`, `description`, `date`, `instructor_id`, `users`, `likes`, `available_seats`, `schedule`, `sessions`, `hours`) VALUES
(1, '772910d0-a747-11ed-a3e2-af95595eaee7.webp', 1, 100, 'CSS', 'CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.', '2023-02-09', 1, NULL, NULL, 30, '0', 12, 2),
(2, '3a787490-a748-11ed-87ec-c554edb1227e.webp', 1, 150, 'JavaScript', 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn.', '2023-02-08', 1, NULL, NULL, 30, '0', 12, 2),
(3, '97675950-a748-11ed-87ec-c554edb1227e.webp', 1, 200, 'Node JS', 'Node. js is an open-source, cross-platform JavaScript runtime environment and library for running web applications outside the client\'s browser.', '2023-02-17', 2, NULL, NULL, 10, '0', 20, 2),
(120, 'e3d58c90-aa67-11ed-ab3a-f5787c2392c2.webp', 1, 600, 'MySQL', 'MySQL is a relational database management system (RDBMS) developed by Oracle that is based on structured query language (SQL). A database is a structured collection of data. It may be anything from a simple shopping list to a picture gallery or a place to hold the vast amounts of information in a corporate network.', '2023-02-12', 2, NULL, NULL, NULL, NULL, 6, 2),
(121, '08875470-aa6c-11ed-ab3a-f5787c2392c2.webp', 4, 100, 'Scratch 1&2', 'Scratch is a visual programming language that allows students to create their own interactive stories, games and animations. As students design Scratch projects, they learn to think creatively, reason systematically, and work collaboratively.', '2023-02-12', 1, NULL, NULL, NULL, NULL, 12, 2),
(122, '0270d6a0-aa6d-11ed-ab3a-f5787c2392c2.webp', 4, 100, 'App Inventor', 'App Inventor lets you develop applications for Android phones using a web browser and either a connected phone or emulator.', '2023-02-12', 1, NULL, NULL, NULL, NULL, 12, 2),
(123, '40f68b90-aa6d-11ed-ab3a-f5787c2392c2.webp', 4, 100, 'Arduino', 'Arduino is an open hardware development board that can be used by tinkerers, hobbyists, and makers to design and build devices that interact with the real world.', '2023-02-12', 1, NULL, NULL, NULL, NULL, 12, 2),
(124, '8e302dc0-aa6e-11ed-ab3a-f5787c2392c2.webp', 7, 200, 'Robotics', ' Make your robot, Learn sensors and motion mechanics, Ready for competitions and Perform 6 robot missions.', '2023-02-12', 1, NULL, NULL, NULL, NULL, 6, 2),
(125, 'cec45ae0-aa6f-11ed-ab3a-f5787c2392c2.webp', 7, 300, '', 'Construct your model, Install Sensors and motors, Laser cutting, Bluetooth interface, Perform 6 workshops.', '0000-00-00', 1, NULL, NULL, NULL, NULL, 6, 2),
(126, '4ba0b920-b1fd-11ed-86de-252650a83d78.jpg', 8, 100, 'Flutter', 'Flutter is Google\'s portable UI toolkit for crafting beautiful, natively compiled applications for mobile, web, and desktop from a single codebase. Flutter works with existing code, is used by developers and organizations around the world, and is free and open source.', '0000-00-00', 2, NULL, NULL, NULL, NULL, 16, 2);

--
-- Triggers `courses`
--
DELIMITER $$
CREATE TRIGGER `course_rel` BEFORE DELETE ON `courses` FOR EACH ROW DELETE FROM tracks_courses_relations WHERE course_id = OLD.id
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `course_category`
--

CREATE TABLE `course_category` (
  `id` smallint(20) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `course_category`
--

INSERT INTO `course_category` (`id`, `name`) VALUES
(1, 'Web'),
(2, 'App'),
(3, 'Machine Learning'),
(4, 'Basic'),
(7, 'Electronics'),
(8, 'Mobile Development');

-- --------------------------------------------------------

--
-- Table structure for table `instructors`
--

CREATE TABLE `instructors` (
  `id` int(11) NOT NULL,
  `name` char(254) NOT NULL,
  `image` mediumtext NOT NULL,
  `specialize` char(254) NOT NULL,
  `details` mediumtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `instructors`
--

INSERT INTO `instructors` (`id`, `name`, `image`, `specialize`, `details`) VALUES
(1, 'Ahmed Morsy', '8dadceb0-a74a-11ed-9ed1-d36feb2ae008.jpg', 'Web Development', 'Experience in web development using PHP, Laravel'),
(2, 'Omar Ahmed', 'd5da1b10-aa80-11ed-88bc-8d8039c4db05.png', 'Flutter', 'I have a 3 years\' experience in mobile development using flutter');

-- --------------------------------------------------------

--
-- Table structure for table `latest_news`
--

CREATE TABLE `latest_news` (
  `id` int(20) NOT NULL,
  `image` mediumtext NOT NULL,
  `title` char(254) NOT NULL,
  `description` mediumtext NOT NULL,
  `date` datetime NOT NULL,
  `expiration_date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `latest_news`
--

INSERT INTO `latest_news` (`id`, `image`, `title`, `description`, `date`, `expiration_date`) VALUES
(1, 'flutter.jpg', 'Flutter Course', 'We are happy to announce that we have added a new course for mobile development using flutter', '2023-02-08 00:00:00', '2023-02-15');

-- --------------------------------------------------------

--
-- Table structure for table `message`
--

CREATE TABLE `message` (
  `id` tinyint(10) NOT NULL,
  `name` varchar(20) NOT NULL,
  `email` varchar(50) NOT NULL,
  `message` varchar(200) NOT NULL,
  `date` date NOT NULL DEFAULT current_timestamp(),
  `approved` tinyint(5) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `message`
--

INSERT INTO `message` (`id`, `name`, `email`, `message`, `date`, `approved`) VALUES
(1, 'test', 'test@example.com', 'test', '2022-03-28', 1),
(2, 'test', 'test@example.com', 'test', '2022-03-28', 0),
(3, 'test', 'test@example.com', 'test', '2022-03-28', 0),
(4, 'sender', 'test@example.com', 'Message body', '2022-03-28', 0),
(6, 'Mohamed Nasr', 'test@example.com', 'fffgfgfgfgfgf', '2022-09-17', 1),
(30, 'Ahmed Morsy', 'ahmedmorsi3634@gmail.com', 'Hi gyugyugyugyuguguuyuyyuyuuyuyyuyuyuyuyuyuyuyu', '2023-02-19', 1);

-- --------------------------------------------------------

--
-- Table structure for table `permission`
--

CREATE TABLE `permission` (
  `role` varchar(40) NOT NULL,
  `url` varchar(40) NOT NULL,
  `method` varchar(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `permission`
--

INSERT INTO `permission` (`role`, `url`, `method`) VALUES
('admin', '*', '*'),
('viewer', '/users/', 'POST');

-- --------------------------------------------------------

--
-- Table structure for table `promo_code`
--

CREATE TABLE `promo_code` (
  `id` int(11) NOT NULL,
  `promo_code` varchar(20) NOT NULL,
  `discount` smallint(10) NOT NULL,
  `markter_id` smallint(10) NOT NULL,
  `expiration_date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `promo_code`
--

INSERT INTO `promo_code` (`id`, `promo_code`, `discount`, `markter_id`, `expiration_date`) VALUES
(2, 'sjdlkskajk', 20, 2, '2023-02-28'),
(3, 'wdedwedwe1', 10, 1, '2023-03-13');

-- --------------------------------------------------------

--
-- Table structure for table `request_registration`
--

CREATE TABLE `request_registration` (
  `ID` tinyint(126) NOT NULL,
  `username` mediumtext NOT NULL,
  `password` mediumtext NOT NULL,
  `email` mediumtext NOT NULL,
  `name` mediumtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `request_registration`
--

INSERT INTO `request_registration` (`ID`, `username`, `password`, `email`, `name`) VALUES
(13, 'test', '$2b$11$r1MMRHfSk95qGXD.y/168OJnP9pw5VBid5Jdg8CHQUN6XYSVDSdJy', 'test@example.com', 'Mohamed Nasr');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `ID` tinyint(126) NOT NULL,
  `name` char(254) NOT NULL,
  `image` mediumtext NOT NULL,
  `perfect_role` char(254) NOT NULL,
  `degree` enum('excellent','very good','good','acceptable','bad') NOT NULL,
  `phone_number` int(11) NOT NULL,
  `branch` char(254) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`ID`, `name`, `image`, `perfect_role`, `degree`, `phone_number`, `branch`) VALUES
(1, 'Mohamed Ahmed Nasr', 'assets/img/Blank-Photo.jpg', 'FullStack Web Developer', 'excellent', 2147483647, 'Maadi'),
(2, 'Mohamed Osama Khamis', 'assets/img/Blank-Photo.jpg', 'FullStack Developer', 'excellent', 2147483647, 'Maadi'),
(3, 'Abdelrahman Diab', 'assets/img/Blank-Photo.jpg', 'FullStack Web Developer', 'excellent', 2147483647, 'Maadi'),
(4, 'Mohamed Hassan', 'assets/img/Blank-Photo.jpg', 'FullStack Web Developer', 'excellent', 1003330000, 'Maadi');

-- --------------------------------------------------------

--
-- Table structure for table `tracks`
--

CREATE TABLE `tracks` (
  `ID` int(11) NOT NULL,
  `name` char(254) NOT NULL,
  `image` mediumtext NOT NULL,
  `description` mediumtext NOT NULL,
  `instructor_id` int(11) NOT NULL,
  `available_seats` smallint(255) NOT NULL,
  `schedule` mediumtext NOT NULL,
  `price` smallint(255) NOT NULL,
  `duration` mediumtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tracks`
--

INSERT INTO `tracks` (`ID`, `name`, `image`, `description`, `instructor_id`, `available_seats`, `schedule`, `price`, `duration`) VALUES
(1, 'EMPOWER', 'Blank-Photo.jpg', 'One of the most amazing and attractive tracks that all ages should explore.\r\n                  It is the gate to the technology and programming world.\r\n                  In this journey, student will travel between many applications, create different apps, make circuits and enjoy animation.', 1, 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(2, 'OMEGA', 'Blank-Photo.jpg', 'All people are looking for this course. they are curious to learn robots and internet of things. We feel astonished when we see robots move, talk and interact. In this journey, student will assemble the robots, learn sensors, and perform missions. Students will explore the world of Internet of Things (IOT), construct models, and monitor/control through mobile.', 1, 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(5, 'GOLDEN', 'Blank-Photo.jpg', 'In this journey, student will travel through a complete, professional, and simplified track Student will learn how to construct and style websites. Then how to make it dynamic and interactive using JavaScript. Student will develop project database and learn how to manipulate. Finally, student will learn how to create webserver, send/receive requests, and connect webpage to the database. By the end of this track, student can build a complete website, Frontend and Backend. Student can start exploring freelancing world, start real life, and promote his/her work.', 1, 30, '5.00 pm - 7.00 pm', 2000, '15 weeks'),
(6, 'MEGA', 'Blank-Photo.jpg', 'In this journey, student will develop mobile application using Flutter. Then how to integrate the application with the website and database. Finally, student will develop Mega project that cover all aspects.', 1, 30, '5.00 pm - 7.00 pm', 999, '15 weeks');

--
-- Triggers `tracks`
--
DELIMITER $$
CREATE TRIGGER `track_rel` BEFORE DELETE ON `tracks` FOR EACH ROW DELETE FROM tracks_courses_relations WHERE track_id = OLD.id
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `tracks_courses_relations`
--

CREATE TABLE `tracks_courses_relations` (
  `id` int(11) NOT NULL,
  `course_id` int(11) NOT NULL,
  `track_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tracks_courses_relations`
--

INSERT INTO `tracks_courses_relations` (`id`, `course_id`, `track_id`) VALUES
(25, 121, 1),
(26, 122, 1),
(27, 123, 1),
(28, 1, 5),
(29, 2, 5),
(30, 3, 6),
(31, 120, 5),
(32, 124, 2),
(33, 125, 2);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `regD` varchar(255) NOT NULL,
  `dob` varchar(255) NOT NULL,
  `pMob` varchar(255) NOT NULL,
  `sMob` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `exp` varchar(255) NOT NULL,
  `hSibling` tinyint(1) NOT NULL,
<<<<<<< HEAD
  `type` int(5) NOT NULL
=======
  `type` int(5) NOT NULL,
  `isConfirmed` tinyint(2) NOT NULL DEFAULT 0
>>>>>>> af4734df54b58ebe3d2b8ae303c3f381d180ca04
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `regD`, `dob`, `pMob`, `sMob`, `address`, `exp`, `hSibling`, `type`, `isConfirmed`) VALUES
(1, 'final', 'final@gmail.com', '$2b$10$DHpU63yTdlVUqEhCl5NQsOZtGnvNTo4TmQMrkQMGki7jqTrPJcYVi', '', '', '', '', '', '', 0, 3, 0),
(2, 'gg', 'gg@gmail.com', '$2b$10$Cb826ovsT30IrTTI59epy.tNpeteerAbi4vRlp.NfB3bWuvxWWTLa', '', '', '', '', '', '', 0, 3, 0),
(3, 'hemmx', 'hemmx@gmail.com', '$2b$10$sy5Msb9ZvkIPnW1n2/GQq.TIW0HI9HUMUT3iZQESlBNg0RoD3XdAK', '', '', '', '', '', '', 0, 1, 0),
(4, 'o', 'o@gmail.com', '$2b$10$KARD0eiepTxFQ/XauXWeZ.KFvTDJm9/ftlctgvKlOOnpREfhcR9/6', '', '', '', '', '', '', 0, 0, 0),
(8, 'oo', 'oo@gmail.com', '$2b$10$KARD0eiepTxFQ/XauXWeZ.KFvTDJm9/ftlctgvKlOOnpREfhcR9/6', '2018-5-5', '2008-5-5', '01111111', '0111115', 'home', 'very good', 0, 1, 0),
(9, 'omar', 'omar234@gmail.com', '$2b$10$WAai6g1iDaTruUYtsu/Bo.dvpZ5OynaW3YV6RSuVROrmxORBg1XBK', '2023-06-23 10:17:36.425000', '2004/8/4', '01142011650', '01111333332', 'helwan', 'very good', 0, 1, 0),
(20, 'Mohamed', 'mohamed@gmail.com', '$2b$10$54waufd6tFPM2rfSPnF3C.tsRUvoeTvUfBTaomJxIvnuAh3vBQAGe', '2023-07-07 21:18:59.435', '2023-07-04', '01017479880', '01017479880', 'Salah El dien towers', 'no', 0, 1, 0),
(21, 'Ahmed Morsy', 'ahmedmorsy9875@gmail.com', '$2b$10$mHrJs/B4FOUP33VO4wft3uUwaGIi9or7D/uSZQzk/BrRi8ng.WlDm', '2023-07-07 21:48:50.642', '2023-06-29', '01017479880', '01005267279', 'Salah El dien towers', 'no', 0, 1, 0),
(37, 'Omar ahmed', 'omartpp9741@gmail.com', '$2b$10$na.oLcSAF8K5KKXb5OEx7.tLDmoN2JqXYn9Miy9DdXuKuI.cVoaWO', '2023-07-09 21:55:19.735', '2023-07-12', '01140149948', '01140149948', 'Ismail kamel', '5', 0, 1, 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `about_us`
--
ALTER TABLE `about_us`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `account`
--
ALTER TABLE `account`
  ADD PRIMARY KEY (`ID`),
  ADD UNIQUE KEY `email` (`email`) USING HASH;

--
-- Indexes for table `achievements`
--
ALTER TABLE `achievements`
  ADD PRIMARY KEY (`id`);

--
<<<<<<< HEAD
-- Indexes for table `applications`
--
ALTER TABLE `applications`
  ADD PRIMARY KEY (`id`);
=======
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);
>>>>>>> af4734df54b58ebe3d2b8ae303c3f381d180ca04

--
-- Indexes for table `branches`
--
ALTER TABLE `branches`
  ADD UNIQUE KEY `ID` (`ID`);

--
-- Indexes for table `contact`
--
ALTER TABLE `contact`
  ADD UNIQUE KEY `skype` (`skype`),
  ADD UNIQUE KEY `phone_number` (`phone_number`,`email`,`facebook`,`twitter`,`instagram`,`linkedin`) USING HASH;

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD UNIQUE KEY `ID` (`id`),
  ADD KEY `instructor_fk` (`instructor_id`),
  ADD KEY `category_fk` (`category_id`);

--
-- Indexes for table `course_category`
--
ALTER TABLE `course_category`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `instructors`
--
ALTER TABLE `instructors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `latest_news`
--
ALTER TABLE `latest_news`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `message`
--
ALTER TABLE `message`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `promo_code`
--
ALTER TABLE `promo_code`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `request_registration`
--
ALTER TABLE `request_registration`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD UNIQUE KEY `ID` (`ID`,`phone_number`);

--
-- Indexes for table `tracks`
--
ALTER TABLE `tracks`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `instructor_foreign_key` (`instructor_id`);

--
-- Indexes for table `tracks_courses_relations`
--
ALTER TABLE `tracks_courses_relations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `courses_foreign_course` (`course_id`),
  ADD KEY `track_foreign_key` (`track_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `achievements`
--
ALTER TABLE `achievements`
  MODIFY `id` smallint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
<<<<<<< HEAD
-- AUTO_INCREMENT for table `applications`
--
ALTER TABLE `applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;
=======
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
>>>>>>> af4734df54b58ebe3d2b8ae303c3f381d180ca04

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=128;

--
-- AUTO_INCREMENT for table `course_category`
--
ALTER TABLE `course_category`
  MODIFY `id` smallint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `instructors`
--
ALTER TABLE `instructors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `latest_news`
--
ALTER TABLE `latest_news`
  MODIFY `id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `message`
--
ALTER TABLE `message`
  MODIFY `id` tinyint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `promo_code`
--
ALTER TABLE `promo_code`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `request_registration`
--
ALTER TABLE `request_registration`
  MODIFY `ID` tinyint(126) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `ID` tinyint(126) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `tracks`
--
ALTER TABLE `tracks`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `tracks_courses_relations`
--
ALTER TABLE `tracks_courses_relations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=38;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `courses`
--
ALTER TABLE `courses`
  ADD CONSTRAINT `category_fk` FOREIGN KEY (`category_id`) REFERENCES `course_category` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `instructor_fk` FOREIGN KEY (`instructor_id`) REFERENCES `instructors` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
