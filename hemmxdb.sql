-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 07, 2023 at 09:59 PM
-- Server version: 10.4.27-MariaDB
-- PHP Version: 8.1.12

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
(1, '<p><strong>HEMMX Programming Academy</strong>&nbsp;in Egypt is dedicated to working in partnership with parents and students to provide a world-class teaching and learning environment to develop students as creative programmers ready for the present and future.<br><br>Our vision is to prepare&nbsp;<strong>professional young programmers&nbsp;</strong>up to the market level!<br>We cooperate with leading&nbsp;<code>software</code>&nbsp;and training companies to create simplified curriculum.<br><br>Our mission is to discover the abilities and potential of future generations, as well as erasing ignorance about programming.<br><br>HEMMX started mid 2017 and was able to successfully organize many programming programs.<br><br>The fruit of this was a large number of successful students, who had high hopes in their eyes for a bright future in which their ambitions would be realized.</p>', 'hagdaghj.png');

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
(10, 'TAJAN - GREAT DAY', '......................................................................................................', '{\"data\":[\"2f0215d0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f023ce0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f023ce1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f0263f0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f0263f1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f02b210-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f02b211-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f02d920-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f030030-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"2f032740-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(11, 'ALGHAD ELMOSHREK - AWESOME DAY', '..............................................................................................', '{\"data\":[\"4f96d830-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f96d831-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f96ff40-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f972650-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f974d60-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f974d61-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f974d62-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f977470-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f979b80-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"4f979b81-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(12, 'ALKASHAFA - FANTASTIC DAY', '.........................................................................................................', '{\"data\":[\"67c3f640-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c3f641-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c3f642-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c41d50-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c41d51-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c44460-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c46b70-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c46b71-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c49280-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"67c4b990-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(13, 'MAADI LIBRARY - AMAZING DAY', '...............................................................................................................', '{\"data\":[\"84cd20e0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f2-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f3-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd47f4-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd9610-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd9611-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"84cd9612-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(14, 'MERSAL - LOVELY DAY', '.................................................................................', '{\"data\":[\"abe229f0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe229f1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe25100-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe27810-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe27811-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f20-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f21-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f22-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"abe29f23-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(15, 'MOKAOLLLN - EXCITING DAY', '.................................................................................', '{\"data\":[\"c1479c80-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1479c81-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c147eaa0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c147eaa1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14811b0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14811b1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14838c0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14838c1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14838c2-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1485fd0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1485fd1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c1485fd2-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14886e0-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14886e1-a6e9-11ed-87bb-01d7cb13c62b.webp\",\"c14886e2-a6e9-11ed-87bb-01d7cb13c62b.webp\"]}', 'event'),
(17, 'ORCE', 'The tournament includes four competitions for robot programming and design, which are:\r\n1- Sumo Sumo\r\n2- Trace a line Trace a line\r\n3- Collect the balls the balls\r\n4- Open Open Competition\r\nThe Egyptian Open Robot Championship qualifies the participating teams to participate in the annual Arab Open Robot Championship, which is held every year in one of the Arab countries.', '{\"data\":[\"ed194670-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed194671-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed196d80-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed199490-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed19bba0-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed1b6950-a6ed-11ed-8440-d78fd8ab0fbd.webp\",\"ed1b6951-a6ed-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition'),
(18, 'FIRST LEGO LEAGUE', 'FIRST LEGO League guides youth through STEM learning and exploration at an early age. From Discover, to Explore, and then to Challenge, students will understand the basics of STEM and apply their skills in an exciting competition while building habits of learning, confidence, and teamwork skills along the way.', '{\"data\":[\"120e55b0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120e7cc0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120e7cc1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120ea3d0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120ecae0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"120ecae1-a6ee-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition'),
(19, 'MINESWEEPER', 'Minesweepers is an international robotic competition on humanitarian demining that aims at motivating researchers and developers to work on innovative solutions for this serious problem.\r\n', '{\"data\":[\"1faf1ab0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf41c0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf41c1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf68d0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf68d1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"1faf8fe0-a6ee-11ed-8440-d78fd8ab0fbd.webp\"]}', 'competition'),
(20, 'VEX', 'All students are natural scientists and engineers. They love to question, tinker, experiment and play. VEX competitions foster these skills and capitalize on the motivational effects of competitions and robotics to help all students create an identity as a STEM learner. VEX competitions are also a great way to expose students to valuable soft skills like communication, collaboration and time-management in a fun and authentic way. The VEX Robotics competition prepares students to become future in', '{\"data\":[\"2f4bafb0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bd6c0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bd6c1-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bd6c2-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bfdd0-a6ee-11ed-8440-d78fd8ab0fbd.webp\",\"2f4bfdd1-a6ee-11ed-8440-d78fd8ab0fbd.webp\"]}', 'event');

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
  `schedule` mediumtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `image`, `category_id`, `price`, `course_name`, `description`, `date`, `instructor_id`, `users`, `likes`, `available_seats`, `schedule`) VALUES
(96, 'WhatsApp Image 2023-01-24 at 8.43.35 PM.jpeg', 1, 100, 'CSS', 'CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.', '2023-02-09', 1, NULL, NULL, 30, '0'),
(97, 'javascript.webp', 1, 150, 'JavaScript', 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn.', '0000-00-00', 1, NULL, NULL, 30, '0'),
(98, 'assets/img/Blank-Photo.jpg', 1, 120, 'Photoshop', 'Create Beautiful Images, Graphics, Paintings, and 3D Artwork on Your Desktop and iPad. If You Can Dream It, You Can Make It with Photoshop course. Join Today! All-new Smart Sharpen. 3D Printing.  Camera shake reduction. Custom Toolbars.', '2022-07-28', 1, NULL, NULL, 10, '0'),
(99, 'assets/img/Blank-Photo.jpg', 1, 140, 'Illustrator', 'The Intuitive App for Creating Logos, Icons & Graphics for Mobile, Web or Print. Free Product Updates. Make Pixel-Perfect Art. Adobe Stock Templates. Step-by-Step Tutorials. Stability Enhancements. Crop Images More Easily. Faster Font Finding.', '2022-07-28', 1, NULL, NULL, 10, '0'),
(104, 'assets/img/Blank-Photo.jpg', 1, 110, 'test', 'test.', '2022-09-17', 1, NULL, NULL, 30, 'ggg'),
(107, 'assets/img/Blank-Photo.jpg', 2, 999, 'test1', 'test', '2023-01-28', 1, NULL, NULL, 30, 'test'),
(108, 'assets/img/Blank-Photo.jpg', 1, 999, 'FFFFF', 'FFFFF', '2023-01-29', 1, NULL, NULL, 60, '0'),
(109, '84e7c550-a65b-11ed-b552-afa63ee77117.jpg', 1, 999, 'test1', 'nasndasjkdnakjxnasknxaknsxjkasnddjkadsndsdsnkdk', '2023-02-07', 1, NULL, NULL, 30, '0'),
(119, 'dfdb2830-a65b-11ed-b552-afa63ee77117.jpg', 1, 553, 'asudias', 'sindasidjbasjdbajbsindasidjbasjdbajbsindasidjbasjdbajbsindasidjbasjdbajbsindasidjbasjdbajb', '2023-02-07', 3, NULL, NULL, NULL, NULL);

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
(1, 'web'),
(2, 'app'),
(3, 'machine learning'),
(4, 'hi');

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
(1, 'Omar ahmed', 'Screenshot 2023-01-29 191357.png', 'sdafadwda', 'sdawdwdad'),
(3, 'Omar', 'Screenshot_20221201_051814.png', 'wadwasdsssssssssssssssss', 'awdasdawdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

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
(6, 'web.webp', 'test', 'testtesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttestte', '2000-02-12 00:00:00', '4566-03-04'),
(7, 'WhatsApp Image 2023-01-21 at 11.26.11 PM (1).jpeg', 'asvuvxvasvhxa', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', '2023-02-04 00:00:00', '2023-02-11');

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
(2, 'test', 'test@example.com', 'test', '2022-03-28', 1),
(3, 'test', 'test@example.com', 'test', '2022-03-28', 1),
(4, 'sender', 'test@example.com', 'Message body', '2022-03-28', 0),
(5, 'Tester one', 'test@example.com', 'this message will appear in the message body section', '2022-03-28', 1),
(6, 'Mohamed Nasr', 'test@example.com', 'fffgfgfgfgfgf', '2022-09-17', 1);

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
  `topic` char(254) NOT NULL,
  `C_ID` mediumtext NOT NULL,
  `C_name` set('Scratch 1&2','App inventor 1&2','Arduino','Robot','Project','HTML','CSS','JavaScript','MySQL','NodeJS','Dart','Flutter') NOT NULL,
  `description` mediumtext NOT NULL,
  `instructor` char(254) NOT NULL,
  `available_seats` smallint(255) NOT NULL,
  `schedule` mediumtext NOT NULL,
  `price` smallint(255) NOT NULL,
  `duration` mediumtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tracks`
--

INSERT INTO `tracks` (`ID`, `name`, `image`, `topic`, `C_ID`, `C_name`, `description`, `instructor`, `available_seats`, `schedule`, `price`, `duration`) VALUES
(1, 'EMPOWER', 'assets/img/Blank-Photo.jpg', 'Web Development', '96,97,98,99', 'Scratch 1&2,App inventor 1&2,Arduino', 'One of the most amazing and attractive tracks that all ages should explore.\r\n                  It is the gate to the technology and programming world.\r\n                  In this journey, student will travel between many applications, create different apps, make circuits and enjoy animation.', 'Ahmed Majed', 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(2, 'OMEGA', 'assets/img/Blank-Photo.jpg', 'Web development', '96,97,98,99', 'Robot,Project', 'All people are looking for this course. they are curious to learn robots and internet of things. We feel astonished when we see robots move, talk and interact. In this journey, student will assemble the robots, learn sensors, and perform missions. Students will explore the world of Internet of Things (IOT), construct models, and monitor/control through mobile.', 'Ahmed Majid', 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(5, 'GOLDEN', 'assets/img/Blank-Photo.jpg', 'Web development', '96,97,98,99', 'HTML,CSS,JavaScript,MySQL,NodeJS', 'In this journey, student will travel through a complete, professional, and simplified track Student will learn how to construct and style websites. Then how to make it dynamic and interactive using JavaScript. Student will develop project database and learn how to manipulate. Finally, student will learn how to create webserver, send/receive requests, and connect webpage to the database. By the end of this track, student can build a complete website, Frontend and Backend. Student can start exploring freelancing world, start real life, and promote his/her work.', 'Ahmed Majid', 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(6, 'MEGA', 'assets/img/Blank-Photo.jpg', 'Multi-platform development', '96,97,98,99', 'Dart,Flutter', 'In this journey, student will develop mobile application using Flutter. Then how to integrate the application with the website and database. Finally, student will develop Mega project that cover all aspects.', 'Ahmed Majid', 30, '5.00 pm - 7.00 pm', 999, '15 weeks');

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
  ADD PRIMARY KEY (`ID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `achievements`
--
ALTER TABLE `achievements`
  MODIFY `id` smallint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=120;

--
-- AUTO_INCREMENT for table `course_category`
--
ALTER TABLE `course_category`
  MODIFY `id` smallint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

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
  MODIFY `id` tinyint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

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
