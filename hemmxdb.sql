-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 05, 2023 at 01:42 PM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 8.1.6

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
  `img` text NOT NULL,
  `type` char(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `achievements`
--

INSERT INTO `achievements` (`id`, `title`, `description`, `img`, `type`) VALUES
(2, 'hemmx', 'yuahdsvjhsfsdfsdfsdfsdfsdfsdasda', 'hagdaghj.png', 'competition');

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
  `topic` char(254) NOT NULL,
  `price` smallint(255) NOT NULL,
  `course_name` char(254) NOT NULL,
  `description` mediumtext NOT NULL,
  `date` date NOT NULL DEFAULT current_timestamp(),
  `instructor_id` int(11) NOT NULL,
  `users` smallint(255) DEFAULT NULL,
  `likes` smallint(255) DEFAULT NULL,
  `available_seats` smallint(255) DEFAULT NULL,
  `schedule` mediumtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `image`, `topic`, `price`, `course_name`, `description`, `date`, `instructor_id`, `users`, `likes`, `available_seats`, `schedule`) VALUES
(96, 'WhatsApp Image 2023-01-24 at 8.43.35 PM.jpeg', 'Web deveolpment1', 100, 'CSS', 'CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.', '2023-02-09', 1, NULL, NULL, 30, '0'),
(97, 'javascript.webp', 'Web deveo', 150, 'JavaScript', 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn.', '0000-00-00', 1, NULL, NULL, 30, '0'),
(98, 'assets/img/Blank-Photo.jpg', 'Photo design & Software', 120, 'Photoshop', 'Create Beautiful Images, Graphics, Paintings, and 3D Artwork on Your Desktop and iPad. If You Can Dream It, You Can Make It with Photoshop course. Join Today! All-new Smart Sharpen. 3D Printing.  Camera shake reduction. Custom Toolbars.', '2022-07-28', 1, NULL, NULL, 10, '0'),
(99, 'assets/img/Blank-Photo.jpg', 'Photo design & Software', 140, 'Illustrator', 'The Intuitive App for Creating Logos, Icons & Graphics for Mobile, Web or Print. Free Product Updates. Make Pixel-Perfect Art. Adobe Stock Templates. Step-by-Step Tutorials. Stability Enhancements. Crop Images More Easily. Faster Font Finding.', '2022-07-28', 1, NULL, NULL, 10, '0'),
(104, 'assets/img/Blank-Photo.jpg', 'test', 110, 'test', 'test.', '2022-09-17', 1, NULL, NULL, 30, 'ggg'),
(107, 'assets/img/Blank-Photo.jpg', 'test', 999, 'test1', 'test', '2023-01-28', 1, NULL, NULL, 30, 'test'),
(108, 'assets/img/Blank-Photo.jpg', 'Web developer', 999, 'FFFFF', 'FFFFF', '2023-01-29', 1, NULL, NULL, 60, '0'),
(109, 'assets/img/Blank-Photo.jpg', 'test1', 999, 'test1', 'test1', '2023-01-29', 1, NULL, NULL, 30, '0'),
(110, 'assets/img/Blank-Photo.jpg', 'test2', 100, 'test2', 'test2', '2023-01-29', 1, NULL, NULL, 30, '0'),
(117, 'WhatsApp Image 2023-01-21 at 11.26.11 PM (1).jpeg', 'Web deveolpment', 62, 'svxghsav', 'sahvxahvxahsxvasabhsavjxajsxvxas', '2023-02-08', 3, NULL, NULL, NULL, NULL);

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
(1, 'Omar ahmed', 'Screenshot 2023-01-29 191357.png', 'sdafadwda', 'sdawdwdad'),
(3, 'Omar', 'Screenshot_20221201_051814.png', 'wadwasdsssssssssssssssss', 'awdasdawdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'),
(4, 'Omar', 'Screenshot_20221107_040512.png', 'sadwdasd', 'awwwwwwaaaaaaaaaaaaaaaaaaaaaaaa');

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

--
-- Indexes for dumped tables
--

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
  ADD KEY `instructor_fk` (`instructor_id`);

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
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `achievements`
--
ALTER TABLE `achievements`
  MODIFY `id` smallint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=118;

--
-- AUTO_INCREMENT for table `instructors`
--
ALTER TABLE `instructors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `latest_news`
--
ALTER TABLE `latest_news`
  MODIFY `id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `message`
--
ALTER TABLE `message`
  MODIFY `id` tinyint(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `courses`
--
ALTER TABLE `courses`
  ADD CONSTRAINT `instructor_fk` FOREIGN KEY (`instructor_id`) REFERENCES `instructors` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
