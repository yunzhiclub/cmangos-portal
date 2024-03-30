/*
 Navicat MySQL Data Transfer

 Source Server         : 3309
 Source Server Type    : MySQL
 Source Server Version : 80200
 Source Host           : localhost:3309
 Source Schema         : minio-brower

 Target Server Type    : MySQL
 Target Server Version : 80200
 File Encoding         : 65001

 Date: 07/03/2024 11:14:31
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for account
-- ----------------------------
DROP TABLE IF EXISTS `account`;
CREATE TABLE `account` (
                           `id` bigint NOT NULL AUTO_INCREMENT,
                           `create_time` datetime(6) DEFAULT NULL,
                           `delete_at` bigint NOT NULL,
                           `deleted` bit(1) DEFAULT NULL,
                           `update_time` datetime(6) DEFAULT NULL,
                           `container_name` varchar(255) DEFAULT NULL,
                           `container_password` varchar(255) DEFAULT NULL,
                           `container_port` int DEFAULT NULL,
                           `container_state` smallint DEFAULT NULL,
                           `container_username` varchar(255) DEFAULT NULL,
                           `label_address` varchar(255) DEFAULT NULL,
                           `name` varchar(255) DEFAULT NULL,
                           `password` varchar(255) DEFAULT NULL,
                           `role` int DEFAULT NULL,
                           `state` bit(1) DEFAULT NULL,
                           `username` varchar(255) DEFAULT NULL,
                           `wechat_num` varchar(255) DEFAULT NULL,
                           PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for annotation
-- ----------------------------
DROP TABLE IF EXISTS `annotation`;
CREATE TABLE `annotation` (
                              `id` bigint NOT NULL AUTO_INCREMENT,
                              `create_time` datetime(6) DEFAULT NULL,
                              `delete_at` bigint NOT NULL,
                              `deleted` bit(1) DEFAULT NULL,
                              `update_time` datetime(6) DEFAULT NULL,
                              `be_success` bit(1) DEFAULT NULL,
                              `error_message` varchar(255) DEFAULT NULL,
                              `json_filename` varchar(255) DEFAULT NULL,
                              `label_xml` text,
                              `personal_id` int DEFAULT NULL,
                              `unique_id` varchar(255) DEFAULT NULL,
                              `my_task_item_id` bigint DEFAULT NULL,
                              PRIMARY KEY (`id`),
                              UNIQUE KEY `UK_4qlkxhnjrnnhns6sx5bqhu55` (`unique_id`),
                              KEY `FKfkyna9024vyj5dxf18i8e10sn` (`my_task_item_id`),
                              CONSTRAINT `FKfkyna9024vyj5dxf18i8e10sn` FOREIGN KEY (`my_task_item_id`) REFERENCES `my_task_item` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for annotation_label
-- ----------------------------
DROP TABLE IF EXISTS `annotation_label`;
CREATE TABLE `annotation_label` (
                                    `id` bigint NOT NULL AUTO_INCREMENT,
                                    `create_time` datetime(6) DEFAULT NULL,
                                    `delete_at` bigint NOT NULL,
                                    `deleted` bit(1) DEFAULT NULL,
                                    `update_time` datetime(6) DEFAULT NULL,
                                    `height` float NOT NULL,
                                    `rotation` float DEFAULT NULL,
                                    `type` varchar(255) NOT NULL,
                                    `width` float NOT NULL,
                                    `x` float NOT NULL,
                                    `y` float NOT NULL,
                                    `annotation_id` bigint NOT NULL,
                                    PRIMARY KEY (`id`),
                                    KEY `FKoa57m803k9gihypy2i4td0klb` (`annotation_id`),
                                    CONSTRAINT `FKoa57m803k9gihypy2i4td0klb` FOREIGN KEY (`annotation_id`) REFERENCES `annotation` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for annotation_personal
-- ----------------------------
DROP TABLE IF EXISTS `annotation_personal`;
CREATE TABLE `annotation_personal` (
                                       `id` bigint NOT NULL AUTO_INCREMENT,
                                       `create_time` datetime(6) DEFAULT NULL,
                                       `delete_at` bigint NOT NULL,
                                       `deleted` bit(1) DEFAULT NULL,
                                       `update_time` datetime(6) DEFAULT NULL,
                                       `be_down_work_clothes` varchar(255) DEFAULT NULL,
                                       `be_upper_work_clothes` varchar(255) DEFAULT NULL,
                                       `down_color` varchar(255) DEFAULT NULL,
                                       `down_style` varchar(255) DEFAULT NULL,
                                       `hair` varchar(255) DEFAULT NULL,
                                       `is_not_full` varchar(255) DEFAULT NULL,
                                       `sex` varchar(255) DEFAULT NULL,
                                       `unique_id` varchar(255) NOT NULL,
                                       `upper_color` varchar(255) DEFAULT NULL,
                                       `upper_style` varchar(255) DEFAULT NULL,
                                       PRIMARY KEY (`id`),
                                       UNIQUE KEY `UK_jtixa5ttftwhflrbk568axhgp` (`unique_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for annotation_result
-- ----------------------------
DROP TABLE IF EXISTS `annotation_result`;
CREATE TABLE `annotation_result` (
                                     `id` bigint NOT NULL AUTO_INCREMENT,
                                     `create_time` datetime(6) DEFAULT NULL,
                                     `delete_at` bigint NOT NULL,
                                     `deleted` bit(1) DEFAULT NULL,
                                     `update_time` datetime(6) DEFAULT NULL,
                                     `annotation_id` bigint NOT NULL,
                                     PRIMARY KEY (`id`),
                                     KEY `FK5gcf6gixyekmfupcabekumm5f` (`annotation_id`),
                                     CONSTRAINT `FK5gcf6gixyekmfupcabekumm5f` FOREIGN KEY (`annotation_id`) REFERENCES `annotation` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for bucket
-- ----------------------------
DROP TABLE IF EXISTS `bucket`;
CREATE TABLE `bucket` (
                          `id` bigint NOT NULL AUTO_INCREMENT,
                          `create_time` datetime(6) DEFAULT NULL,
                          `delete_at` bigint NOT NULL,
                          `deleted` bit(1) DEFAULT NULL,
                          `update_time` datetime(6) DEFAULT NULL,
                          `name` varchar(255) DEFAULT NULL,
                          PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for config
-- ----------------------------
DROP TABLE IF EXISTS `config`;
CREATE TABLE `config` (
                          `id` bigint NOT NULL AUTO_INCREMENT,
                          `create_time` datetime(6) DEFAULT NULL,
                          `delete_at` bigint NOT NULL,
                          `deleted` bit(1) DEFAULT NULL,
                          `update_time` datetime(6) DEFAULT NULL,
                          `description` varchar(255) DEFAULT NULL,
                          `k` varchar(255) DEFAULT NULL,
                          `v` varchar(255) DEFAULT NULL,
                          PRIMARY KEY (`id`),
                          UNIQUE KEY `UK_gew8s4wjrh0d4klryff9a8hep` (`k`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for directory
-- ----------------------------
DROP TABLE IF EXISTS `directory`;
CREATE TABLE `directory` (
                             `id` bigint NOT NULL AUTO_INCREMENT,
                             `create_time` datetime(6) DEFAULT NULL,
                             `delete_at` bigint NOT NULL,
                             `deleted` bit(1) DEFAULT NULL,
                             `update_time` datetime(6) DEFAULT NULL,
                             `bucket_name` varchar(255) NOT NULL,
                             `name` varchar(255) NOT NULL,
                             PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for files
-- ----------------------------
DROP TABLE IF EXISTS `files`;
CREATE TABLE `files` (
                         `id` bigint NOT NULL AUTO_INCREMENT,
                         `create_time` datetime(6) DEFAULT NULL,
                         `delete_at` bigint NOT NULL,
                         `deleted` bit(1) DEFAULT NULL,
                         `update_time` datetime(6) DEFAULT NULL,
                         PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for my_task
-- ----------------------------
DROP TABLE IF EXISTS `my_task`;
CREATE TABLE `my_task` (
                           `id` bigint NOT NULL AUTO_INCREMENT,
                           `create_time` datetime(6) DEFAULT NULL,
                           `delete_at` bigint NOT NULL,
                           `deleted` bit(1) DEFAULT NULL,
                           `update_time` datetime(6) DEFAULT NULL,
                           `collection_time` datetime(6) DEFAULT NULL,
                           `label_begin_id` int NOT NULL,
                           `label_project_id` int DEFAULT NULL,
                           `labeled_image_count` smallint DEFAULT NULL,
                           `name` varchar(255) DEFAULT NULL,
                           `state` smallint DEFAULT NULL,
                           `account_id` bigint NOT NULL,
                           `task_id` bigint NOT NULL,
                           PRIMARY KEY (`id`),
                           KEY `FKh0gkxi2orc88e8eiptvfgrk6l` (`account_id`),
                           KEY `FKdwl7wjvprf3p4n6cn189rp2v0` (`task_id`),
                           CONSTRAINT `FKdwl7wjvprf3p4n6cn189rp2v0` FOREIGN KEY (`task_id`) REFERENCES `task` (`id`),
                           CONSTRAINT `FKh0gkxi2orc88e8eiptvfgrk6l` FOREIGN KEY (`account_id`) REFERENCES `account` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for my_task_item
-- ----------------------------
DROP TABLE IF EXISTS `my_task_item`;
CREATE TABLE `my_task_item` (
                                `id` bigint NOT NULL AUTO_INCREMENT,
                                `create_time` datetime(6) DEFAULT NULL,
                                `delete_at` bigint NOT NULL,
                                `deleted` bit(1) DEFAULT NULL,
                                `update_time` datetime(6) DEFAULT NULL,
                                `annotated_count` smallint DEFAULT NULL,
                                `be_annotated` bit(1) DEFAULT NULL,
                                `bucket` varchar(255) NOT NULL,
                                `prefix` varchar(255) NOT NULL,
                                `my_task_id` bigint NOT NULL,
                                PRIMARY KEY (`id`),
                                KEY `FKef4nl9vvilm49eqxa8e3ajnmg` (`my_task_id`),
                                CONSTRAINT `FKef4nl9vvilm49eqxa8e3ajnmg` FOREIGN KEY (`my_task_id`) REFERENCES `my_task` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ----------------------------
-- Table structure for task
-- ----------------------------
DROP TABLE IF EXISTS `task`;
CREATE TABLE `task` (
                        `id` bigint NOT NULL AUTO_INCREMENT,
                        `create_time` datetime(6) DEFAULT NULL,
                        `delete_at` bigint NOT NULL,
                        `deleted` bit(1) DEFAULT NULL,
                        `update_time` datetime(6) DEFAULT NULL,
                        `bucket` varchar(255) NOT NULL,
                        `collection_time` datetime(6) DEFAULT NULL,
                        `expiration_time` datetime(6) DEFAULT NULL,
                        `image_count` smallint DEFAULT NULL,
                        `object_count` smallint DEFAULT NULL,
                        `prefix` varchar(255) NOT NULL,
                        `serial_number` int DEFAULT NULL,
                        `state` smallint NOT NULL,
                        `receiver_id` bigint DEFAULT NULL,
                        PRIMARY KEY (`id`),
                        UNIQUE KEY `UKhn9t32w850nm2obptqt40iui3` (`bucket`,`prefix`),
                        KEY `FKde2mxr5jrjc43m2abr857npsl` (`receiver_id`),
                        CONSTRAINT `FKde2mxr5jrjc43m2abr857npsl` FOREIGN KEY (`receiver_id`) REFERENCES `account` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = 1;
