-- NutriAI Personalized Diet Recommendation System Database Schema
-- Host: localhost | Port: 3306
-- Database Name: nutriai_db

CREATE DATABASE IF NOT EXISTS `nutriai_db`;
USE `nutriai_db`;

-- -----------------------------------------------------
-- Table `Users`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------
-- Table `Profiles`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Profiles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL UNIQUE,
  `age` INT NOT NULL,
  `gender` ENUM('male', 'female', 'other') NOT NULL,
  `height` FLOAT NOT NULL,
  `weight` FLOAT NOT NULL,
  `activityLevel` INT NOT NULL,
  `fitnessGoal` ENUM('loss', 'maintain', 'gain') NOT NULL,
  `allergies` JSON DEFAULT NULL,
  `dietaryPreferences` JSON DEFAULT NULL,
  `cuisinePreference` ENUM(
    'indian-north', 'indian-south', 'indian-east', 'indian-west',
    'italian', 'chinese', 'mexican', 'american', 'asian',
    'mediterranean', 'other'
  ) DEFAULT 'indian-north',
  `dislikedFoods` JSON DEFAULT NULL,
  `favoriteIngredients` JSON DEFAULT NULL,
  `spiceLevel` ENUM('mild', 'medium', 'spicy', 'very spicy') DEFAULT 'medium',
  `bmr` FLOAT DEFAULT NULL,
  `tdee` FLOAT DEFAULT NULL,
  `targetCalories` FLOAT DEFAULT NULL,
  `macroRatio` JSON DEFAULT NULL,
  `cluster` INT DEFAULT NULL,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_profiles_users` FOREIGN KEY (`userId`) REFERENCES `Users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------
-- Table `MealPlans`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `MealPlans` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `date` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `targetCalories` FLOAT DEFAULT NULL,
  `cuisine` VARCHAR(255) DEFAULT 'indian-north',
  `meals` JSON DEFAULT NULL,
  `nutrients` JSON DEFAULT NULL,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_mealplans_users` FOREIGN KEY (`userId`) REFERENCES `Users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------
-- Table `FoodLogs`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `FoodLogs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `date` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `mealType` ENUM('Breakfast', 'Lunch', 'Dinner', 'Snack') DEFAULT NULL,
  `foodItem` VARCHAR(255) NOT NULL,
  `calories` FLOAT NOT NULL,
  `macros` JSON DEFAULT NULL,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_foodlogs_users` FOREIGN KEY (`userId`) REFERENCES `Users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
