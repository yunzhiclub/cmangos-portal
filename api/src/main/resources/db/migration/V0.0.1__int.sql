/*
 Navicat MySQL Data Transfer

 Source Server         : 10.103
 Source Server Type    : MariaDB
 Source Server Version : 101114 (10.11.14-MariaDB-0+deb12u2)
 Source Host           : 192.168.10.103:3633
 Source Schema         : classicrealmd

 Target Server Type    : MariaDB
 Target Server Version : 101114 (10.11.14-MariaDB-0+deb12u2)
 File Encoding         : 65001

 Date: 23/02/2026 09:37:08
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for account
-- ----------------------------
DROP TABLE IF EXISTS `account`;
CREATE TABLE `account` (
                           `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT 'Identifier',
                           `username` varchar(32) NOT NULL DEFAULT '',
                           `gmlevel` tinyint(3) unsigned NOT NULL DEFAULT 0,
                           `sessionkey` longtext DEFAULT NULL,
                           `v` longtext DEFAULT NULL,
                           `s` longtext DEFAULT NULL,
                           `email` text DEFAULT NULL,
                           `joindate` datetime NOT NULL DEFAULT current_timestamp(),
                           `lockedIp` varchar(30) NOT NULL DEFAULT '0.0.0.0',
                           `failed_logins` int(11) unsigned NOT NULL DEFAULT 0,
                           `locked` tinyint(3) unsigned NOT NULL DEFAULT 0,
                           `last_module` char(32) DEFAULT '',
                           `module_day` mediumint(8) unsigned NOT NULL DEFAULT 0,
                           `active_realm_id` int(11) unsigned NOT NULL DEFAULT 0,
                           `expansion` tinyint(3) unsigned NOT NULL DEFAULT 0,
                           `mutetime` bigint(40) unsigned NOT NULL DEFAULT 0,
                           `locale` varchar(4) NOT NULL DEFAULT '',
                           `os` varchar(4) NOT NULL DEFAULT '0',
                           `platform` varchar(4) NOT NULL DEFAULT '0',
                           `token` text DEFAULT NULL,
                           `flags` int(10) unsigned NOT NULL DEFAULT 0,
                           PRIMARY KEY (`id`),
                           UNIQUE KEY `idx_username` (`username`),
                           KEY `idx_gmlevel` (`gmlevel`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Account System';

-- ----------------------------
-- Table structure for account_banned
-- ----------------------------
DROP TABLE IF EXISTS `account_banned`;
CREATE TABLE `account_banned` (
                                  `id` int(11) NOT NULL AUTO_INCREMENT,
                                  `account_id` int(11) NOT NULL DEFAULT 0 COMMENT 'Account id',
                                  `banned_at` bigint(40) NOT NULL DEFAULT 0,
                                  `expires_at` bigint(40) NOT NULL DEFAULT 0,
                                  `banned_by` varchar(50) NOT NULL,
                                  `unbanned_at` bigint(40) NOT NULL DEFAULT 0,
                                  `unbanned_by` varchar(50) DEFAULT NULL,
                                  `reason` varchar(255) NOT NULL,
                                  `active` tinyint(4) NOT NULL DEFAULT 1,
                                  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Ban List';

-- ----------------------------
-- Table structure for account_logons
-- ----------------------------
DROP TABLE IF EXISTS `account_logons`;
CREATE TABLE `account_logons` (
                                  `id` int(11) NOT NULL AUTO_INCREMENT,
                                  `accountId` int(10) unsigned NOT NULL,
                                  `ip` varchar(30) NOT NULL,
                                  `loginTime` timestamp NOT NULL,
                                  `loginSource` int(10) unsigned NOT NULL,
                                  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- ----------------------------
-- Table structure for account_raf
-- ----------------------------
DROP TABLE IF EXISTS `account_raf`;
CREATE TABLE `account_raf` (
                               `referrer` int(10) unsigned NOT NULL DEFAULT 0,
                               `referred` int(10) unsigned NOT NULL DEFAULT 0,
                               PRIMARY KEY (`referrer`,`referred`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- ----------------------------
-- Table structure for antispam_blacklist
-- ----------------------------
DROP TABLE IF EXISTS `antispam_blacklist`;
CREATE TABLE `antispam_blacklist` (
                                      `string` varchar(64) NOT NULL,
                                      PRIMARY KEY (`string`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- ----------------------------
-- Table structure for antispam_replacement
-- ----------------------------
DROP TABLE IF EXISTS `antispam_replacement`;
CREATE TABLE `antispam_replacement` (
                                        `from` varchar(32) NOT NULL DEFAULT '',
                                        `to` varchar(32) NOT NULL DEFAULT '',
                                        PRIMARY KEY (`from`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- ----------------------------
-- Table structure for antispam_unicode_replacement
-- ----------------------------
DROP TABLE IF EXISTS `antispam_unicode_replacement`;
CREATE TABLE `antispam_unicode_replacement` (
                                                `from` mediumint(5) unsigned NOT NULL DEFAULT 0,
                                                `to` mediumint(5) unsigned NOT NULL DEFAULT 0,
                                                PRIMARY KEY (`from`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- ----------------------------
-- Table structure for ip_banned
-- ----------------------------
DROP TABLE IF EXISTS `ip_banned`;
CREATE TABLE `ip_banned` (
                             `ip` varchar(32) NOT NULL DEFAULT '0.0.0.0',
                             `banned_at` bigint(40) NOT NULL,
                             `expires_at` bigint(40) NOT NULL,
                             `banned_by` varchar(50) NOT NULL DEFAULT '[Console]',
                             `reason` varchar(255) NOT NULL DEFAULT 'no reason',
                             PRIMARY KEY (`ip`,`banned_at`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Banned IPs';

-- ----------------------------
-- Table structure for realmcharacters
-- ----------------------------
DROP TABLE IF EXISTS `realmcharacters`;
CREATE TABLE `realmcharacters` (
                                   `realmid` int(11) unsigned NOT NULL DEFAULT 0,
                                   `acctid` bigint(20) unsigned NOT NULL,
                                   `numchars` tinyint(3) unsigned NOT NULL DEFAULT 0,
                                   PRIMARY KEY (`realmid`,`acctid`),
                                   KEY `acctid` (`acctid`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Realm Character Tracker';

-- ----------------------------
-- Table structure for realmd_db_version
-- ----------------------------
DROP TABLE IF EXISTS `realmd_db_version`;
CREATE TABLE `realmd_db_version` (
                                     `required_z2820_01_realmd_joindate_datetime` bit(1) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Last applied sql update to DB';

-- ----------------------------
-- Table structure for realmlist
-- ----------------------------
DROP TABLE IF EXISTS `realmlist`;
CREATE TABLE `realmlist` (
                             `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
                             `name` varchar(32) NOT NULL DEFAULT '',
                             `address` varchar(32) NOT NULL DEFAULT '127.0.0.1',
                             `port` int(11) NOT NULL DEFAULT 8085,
                             `icon` tinyint(3) unsigned NOT NULL DEFAULT 0,
                             `realmflags` tinyint(3) unsigned NOT NULL DEFAULT 2 COMMENT 'Supported masks: 0x1 (invalid, not show in realm list), 0x2 (offline, set by mangosd), 0x4 (show version and build), 0x20 (new players), 0x40 (recommended)',
                             `timezone` tinyint(3) unsigned NOT NULL DEFAULT 0,
                             `allowedSecurityLevel` tinyint(3) unsigned NOT NULL DEFAULT 0,
                             `population` float unsigned NOT NULL DEFAULT 0,
                             `realmbuilds` varchar(64) NOT NULL DEFAULT '',
                             PRIMARY KEY (`id`),
                             UNIQUE KEY `idx_name` (`name`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Realm System';

-- ----------------------------
-- Table structure for system_fingerprint_usage
-- ----------------------------
DROP TABLE IF EXISTS `system_fingerprint_usage`;
CREATE TABLE `system_fingerprint_usage` (
                                            `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
                                            `fingerprint` int(10) unsigned NOT NULL,
                                            `account` int(10) unsigned NOT NULL,
                                            `ip` varchar(16) NOT NULL,
                                            `realm` int(10) unsigned NOT NULL,
                                            `time` datetime DEFAULT NULL,
                                            `architecture` varchar(16) DEFAULT NULL,
                                            `cputype` varchar(64) DEFAULT NULL,
                                            `activecpus` int(10) unsigned DEFAULT NULL,
                                            `totalcpus` int(10) unsigned DEFAULT NULL,
                                            `pagesize` int(10) unsigned DEFAULT NULL,
                                            PRIMARY KEY (`id`),
                                            KEY `fingerprint` (`fingerprint`),
                                            KEY `account` (`account`),
                                            KEY `ip` (`ip`)
) ENGINE=InnoDB AUTO_INCREMENT=77 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- ----------------------------
-- Table structure for uptime
-- ----------------------------
DROP TABLE IF EXISTS `uptime`;
CREATE TABLE `uptime` (
                          `realmid` int(11) unsigned NOT NULL,
                          `starttime` bigint(20) unsigned NOT NULL DEFAULT 0,
                          `startstring` varchar(64) NOT NULL DEFAULT '',
                          `uptime` bigint(20) unsigned NOT NULL DEFAULT 0,
                          `maxplayers` smallint(5) unsigned NOT NULL DEFAULT 0,
                          PRIMARY KEY (`realmid`,`starttime`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci ROW_FORMAT=DYNAMIC COMMENT='Uptime system';

SET FOREIGN_KEY_CHECKS = 1;
