-- OPTIONAL. The Spring Boot app creates these tables automatically (spring.jpa.hibernate.ddl-auto=update).
-- Use this file only if you prefer to create the database by hand in MySQL Workbench / CLI.

CREATE DATABASE IF NOT EXISTS bankSystem;
USE bankSystem;

CREATE TABLE IF NOT EXISTS signup (
    form_no        VARCHAR(10)  NOT NULL,
    name           VARCHAR(100) NOT NULL,
    father_name    VARCHAR(100) NOT NULL,
    date_of_birth  DATE         NOT NULL,
    gender         VARCHAR(10)  NOT NULL,
    email          VARCHAR(150) NOT NULL,
    marital_status VARCHAR(15)  NOT NULL,
    address        VARCHAR(255) NOT NULL,
    city           VARCHAR(100) NOT NULL,
    pin_code       VARCHAR(10)  NOT NULL,
    state          VARCHAR(100) NOT NULL,
    PRIMARY KEY (form_no)
);

CREATE TABLE IF NOT EXISTS signuptwo (
    form_no          VARCHAR(10) NOT NULL,
    religion         VARCHAR(30) NOT NULL,
    category         VARCHAR(30) NOT NULL,
    income           VARCHAR(30) NOT NULL,
    education        VARCHAR(30) NOT NULL,
    occupation       VARCHAR(30) NOT NULL,
    pan_number       VARCHAR(20) NOT NULL,
    aadhar_number    VARCHAR(20) NOT NULL,
    senior_citizen   VARCHAR(3)  NOT NULL,
    existing_account VARCHAR(3)  NOT NULL,
    PRIMARY KEY (form_no)
);

CREATE TABLE IF NOT EXISTS signupthree (
    form_no      VARCHAR(10)  NOT NULL,
    account_type VARCHAR(40)  NOT NULL,
    card_number  VARCHAR(16)  NOT NULL,
    facility     VARCHAR(255),
    PRIMARY KEY (form_no),
    UNIQUE KEY uk_signupthree_card (card_number)
);

-- pin holds a BCrypt hash, never the plain PIN
CREATE TABLE IF NOT EXISTS login (
    form_no     VARCHAR(10)  NOT NULL,
    card_number VARCHAR(16)  NOT NULL,
    pin         VARCHAR(100) NOT NULL,
    PRIMARY KEY (form_no),
    UNIQUE KEY uk_login_card (card_number)
);

CREATE TABLE IF NOT EXISTS bank (
    id               BIGINT      NOT NULL AUTO_INCREMENT,
    card_number      VARCHAR(16) NOT NULL,
    transaction_date DATETIME(6) NOT NULL,
    transaction_type VARCHAR(15) NOT NULL,
    amount           BIGINT      NOT NULL,
    PRIMARY KEY (id),
    KEY idx_bank_card_number (card_number)
);
