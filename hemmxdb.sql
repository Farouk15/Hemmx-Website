-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 10, 2023 at 03:07 PM
-- Server version: 10.4.22-MariaDB
-- PHP Version: 8.1.2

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `about_us`
--

INSERT INTO `about_us` (`id`, `description`, `image`) VALUES
(1, '<p><strong>HEMMX Programming Academy</strong>&nbsp;in Egypt is dedicated to working in partnership with parents and students to provide a world-class teaching and learning environment to develop students as creative programmers ready for the present and future.<br><br>Our vision is to prepare&nbsp;<strong>professional young programmers&nbsp;</strong>up to the market level!<br>We cooperate with leading&nbsp;<code>software</code>&nbsp;and training companies to create simplified curriculum.<br><br>Our mission is to discover the abilities and potential of future generations, as well as erasing ignorance about programming.<br><br>HEMMX started mid 2017 and was able to successfully organize many programming programs.<br><br>The fruit of this was a large number of successful students, who had high hopes in their eyes for a bright future in which their ambitions would be realized.</p>', 'ef4147c0-a7b7-11ed-ac3c-83cfb07802e1.jpeg');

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `achievements`
--

INSERT INTO `achievements` (`id`, `title`, `description`, `img`, `type`) VALUES
(7, 'hiasdbas', 'sbnajfkjkabsbjjkdsfjkdsjkdjkdjkjksjksdjk', '{\"data\":[\"6d8656e0-a928-11ed-8f9d-9f5b17aae025.png\",\"6d86a500-a928-11ed-8f9d-9f5b17aae025.png\",\"6d86a501-a928-11ed-8f9d-9f5b17aae025.png\"]}', 'competition');

-- --------------------------------------------------------

--
-- Table structure for table `branches`
--

CREATE TABLE `branches` (
  `ID` tinyint(126) NOT NULL,
  `address` mediumtext NOT NULL,
  `phone_number` tinyint(126) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
  `sessions` smallint(255) NOT NULL,
  `hours` smallint(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `image`, `category_id`, `price`, `course_name`, `description`, `date`, `instructor_id`, `users`, `likes`, `available_seats`, `schedule`, `sessions`, `hours`) VALUES
(1, '772910d0-a747-11ed-a3e2-af95595eaee7.webp', 1, 100, 'CSS', 'CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.', '2023-02-09', 1, NULL, NULL, 30, '0', 12, 2),
(2, '3a787490-a748-11ed-87ec-c554edb1227e.webp', 1, 150, 'JavaScript', 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn.', '2023-02-08', 1, NULL, NULL, 30, '0', 12, 2),
(3, '97675950-a748-11ed-87ec-c554edb1227e.webp', 1, 200, 'Node JS', 'Node. js is an open-source, cross-platform JavaScript runtime environment and library for running web applications outside the client\'s browser.', '2023-02-17', 2, NULL, NULL, 10, '0', 20, 2),
(123, '966ab4f0-a7b8-11ed-ac3c-83cfb07802e1.jpg', 1, 56, 'test', 'testtesttesttesttesttesttesttesttesttesttesttesttesttesttest', '2023-02-25', 1, NULL, NULL, NULL, NULL, 45, 45);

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `course_category`
--

INSERT INTO `course_category` (`id`, `name`) VALUES
(1, 'web'),
(2, 'app'),
(3, 'machine learning'),
(4, 'hi'),
(5, 'Multi-platform Development');

--
-- Triggers `course_category`
--
DELIMITER $$
CREATE TRIGGER `course_category` BEFORE DELETE ON `course_category` FOR EACH ROW DELETE FROM courses WHERE course_category = OLD.id
$$
DELIMITER ;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `instructors`
--

INSERT INTO `instructors` (`id`, `name`, `image`, `specialize`, `details`) VALUES
(1, 'Ahmed Morsy', '8dadceb0-a74a-11ed-9ed1-d36feb2ae008.jpg', 'Web Development', 'Experience in web development using PHP, Laravel'),
(2, 'Omar1', '65ffd700-a7b8-11ed-ac3c-83cfb07802e1.jpg', 'wadwasdsssssssssssssssss', 'awdasdawdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `latest_news`
--

INSERT INTO `latest_news` (`id`, `image`, `title`, `description`, `date`, `expiration_date`) VALUES
(1, 'flutter.jpg', 'Flutter Course', 'We are happy to announce that we have added a new course for mobile development using flutter', '2023-02-08 00:00:00', '2023-02-15'),
(2, '95c44520-a79f-11ed-9842-5545c83c0634.jpg', 'asvuvxvasvhxa', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', '2023-02-25 00:00:00', '2023-02-25'),
(10, '8e149240-a7b7-11ed-ac3c-83cfb07802e1.jpg', 'test', 'testtesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttesttest', '2023-03-04 00:00:00', '2023-02-25');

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tracks`
--

INSERT INTO `tracks` (`ID`, `name`, `image`, `description`, `instructor_id`, `available_seats`, `schedule`, `price`, `duration`) VALUES
(1, 'EMPOWER', 'Blank-Photo.jpg', 'One of the most amazing and attractive tracks that all ages should explore.\r\n                  It is the gate to the technology and programming world.\r\n                  In this journey, student will travel between many applications, create different apps, make circuits and enjoy animation.', 1, 40, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(2, 'OMEGA', 'Blank-Photo.jpg', 'All people are looking for this course. they are curious to learn robots and internet of things. We feel astonished when we see robots move, talk and interact. In this journey, student will assemble the robots, learn sensors, and perform missions. Students will explore the world of Internet of Things (IOT), construct models, and monitor/control through mobile.', 1, 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(5, 'GOLDEN', 'Blank-Photo.jpg', 'In this journey, student will travel through a complete, professional, and simplified track Student will learn how to construct and style websites. Then how to make it dynamic and interactive using JavaScript. Student will develop project database and learn how to manipulate. Finally, student will learn how to create webserver, send/receive requests, and connect webpage to the database. By the end of this track, student can build a complete website, Frontend and Backend. Student can start exploring freelancing world, start real life, and promote his/her work.', 2, 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(6, 'MEGA', 'Blank-Photo.jpg', 'In this journey, student will develop mobile application using Flutter. Then how to integrate the application with the website and database. Finally, student will develop Mega project that cover all aspects.', 2, 30, '5.00 pm - 7.00 pm', 999, '15 weeks'),
(11, 'WEB5', 'Blank-Photo.jpg', 'HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH', 2, 15, '5.00 pm - 7.00 pm', 799, '15 weeks'),
(12, 'WEB10', 'Blank-Photo.jpg', 'QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ', 1, 10, '5.00 pm - 7.00 pm', 999, '15 weeks');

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tracks_courses_relations`
--

INSERT INTO `tracks_courses_relations` (`id`, `course_id`, `track_id`) VALUES
(20, 3, 2);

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
-- Indexes for table `tracks_courses_relations`
--
ALTER TABLE `tracks_courses_relations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `track_fk` (`track_id`),
  ADD KEY `course_fk` (`course_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `achievements`
--
ALTER TABLE `achievements`
  MODIFY `id` smallint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=126;

--
-- AUTO_INCREMENT for table `course_category`
--
ALTER TABLE `course_category`
  MODIFY `id` smallint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `instructors`
--
ALTER TABLE `instructors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `latest_news`
--
ALTER TABLE `latest_news`
  MODIFY `id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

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
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT for table `tracks_courses_relations`
--
ALTER TABLE `tracks_courses_relations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `courses`
--
ALTER TABLE `courses`
  ADD CONSTRAINT `category_fk` FOREIGN KEY (`category_id`) REFERENCES `course_category` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `instructor_fk` FOREIGN KEY (`instructor_id`) REFERENCES `instructors` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `tracks_courses_relations`
--
ALTER TABLE `tracks_courses_relations`
  ADD CONSTRAINT `course_fk` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  ADD CONSTRAINT `track_fk` FOREIGN KEY (`track_id`) REFERENCES `tracks` (`ID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
