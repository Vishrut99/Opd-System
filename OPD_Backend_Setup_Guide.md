# OPD Backend Setup Guide (Spring Boot + MySQL)

## Phase 0: Prerequisites & Environment Check

### System Requirements
- **JDK Version**: JDK 11 or higher (preferably JDK 17 for Spring Boot 3.x compatibility)
  - Verify: Open terminal/command prompt and run `java -version`
  - If not installed, download from oracle.com or use OpenJDK

- **MySQL Server**: MySQL 5.7 or 8.0
  - Verify: Open MySQL shell and check `SELECT VERSION();`
  - If not running, start MySQL server

- **Eclipse IDE**: Latest version (2024 or later recommended)
  - Ensure Eclipse has Maven plugin installed (usually pre-installed)

- **Maven**: Version 3.8.1 or higher
  - Eclipse uses embedded Maven, but verify with `mvn -version` in terminal

---

## Phase 1: Database Setup (Do This First)

### Step 1.1: Create Database & Tables

```sql
-- Create database
CREATE DATABASE opd_system;
USE opd_system;

-- Patients Table
CREATE TABLE patients (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    age INT NOT NULL,
    phone_number VARCHAR(15) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Doctors Table
CREATE TABLE doctors (
    doctor_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Appointments Table
CREATE TABLE appointments (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('Scheduled', 'Completed', 'Cancelled') DEFAULT 'Scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE,
    UNIQUE KEY unique_appointment (patient_id, doctor_id, appointment_date, appointment_time)
);

-- Consultations Table
CREATE TABLE consultations (
    consultation_id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT NOT NULL UNIQUE,
    vital_field_1 VARCHAR(50) NOT NULL,
    vital_field_1_value VARCHAR(100) NOT NULL,
    vital_field_2 VARCHAR(50) NOT NULL,
    vital_field_2_value VARCHAR(100) NOT NULL,
    notes TEXT,
    status ENUM('In Progress', 'Completed') DEFAULT 'In Progress',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE CASCADE
);

-- Insert Sample Doctors (for testing)
INSERT INTO doctors (name, specialization, phone_number) VALUES
('Dr. Rajesh Kumar', 'General Physician', '9876543210'),
('Dr. Priya Sharma', 'Cardiologist', '9876543211'),
('Dr. Amit Patel', 'Pediatrician', '9876543212');
```

### Step 1.2: Verify in MySQL Shell

```bash
# Open MySQL shell
mysql -u root -p

# Inside MySQL shell
USE opd_system;
SHOW TABLES;
DESCRIBE patients;
DESCRIBE appointments;
DESCRIBE consultations;
```

---

## Phase 2: Spring Boot Project Creation

### Step 2.1: Create Project via Eclipse

1. **File → New → Spring Starter Project**
2. **Fill in these details EXACTLY**:
   - **Name**: `opd-backend`
   - **Group**: `com.opd`
   - **Artifact**: `opd-backend`
   - **Package**: `com.opd.backend`
   - **Type**: Maven
   - **Java Version**: 17 (or your installed JDK version)
   - **Packaging**: Jar
   - **Description**: OPD System Backend

3. **Click Next → Select Dependencies** (CRITICAL STEP)

### Step 2.2: Dependencies to Select (Exact List)

When the dependency screen appears, search and ADD these:

1. **Spring Web**
   - Provides REST controller support

2. **Spring Data JPA**
   - ORM framework for database operations

3. **MySQL Driver**
   - MySQL JDBC connector (pick version 8.0.x)

4. **Spring Boot DevTools**
   - Auto-reload during development

5. **Lombok**
   - Reduces boilerplate (getters/setters)

6. **Validation**
   - For input validation

**Do NOT add anything else for now.** Extra dependencies = extra issues.

### Step 2.3: Project Creation

- Click Finish
- Wait for Maven to download all dependencies (this takes 2-3 minutes first time)
- You'll see a progress indicator in the bottom right of Eclipse

---

## Phase 3: Project Structure Verification

After creation, your project structure should look like:

```
opd-backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/opd/backend/
│   │   │       ├── OpdBackendApplication.java (Main class)
│   │   │       └── (other files will go here)
│   │   └── resources/
│   │       ├── application.properties
│   │       └── application.yml
│   └── test/
├── pom.xml (THIS IS CRITICAL)
└── README.md
```

---

## Phase 4: Configuration Files Setup

### Step 4.1: application.properties Configuration

**Location**: `src/main/resources/application.properties`

Replace all content with:

```properties
# Server Configuration
server.port=8080
server.servlet.context-path=/api

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/opd_system
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Logging
logging.level.root=INFO
logging.level.com.opd.backend=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# Application Name
spring.application.name=OPD Backend System
```

**Critical Points**:
- `ddl-auto=validate` means Hibernate won't create tables (you created them manually—correct approach)
- Replace `your_mysql_password` with your actual MySQL root password
- Port 8080 is standard; change if needed

### Step 4.2: Verify pom.xml

**Location**: `pom.xml` (in project root)

Open it and check these sections exist:

```xml
<project>
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.opd</groupId>
    <artifactId>opd-backend</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>opd-backend</name>
    
    <properties>
        <java.version>17</java.version>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
    </properties>

    <dependencies>
        <!-- Spring Boot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Spring Data JPA -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>

        <!-- MySQL Driver -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-java</artifactId>
            <version>8.0.33</version>
        </dependency>

        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- Validation -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>

        <!-- Spring Boot DevTools -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

If versions are different, that's OK—Maven will handle it. If entire `<dependency>` blocks are missing, add them manually.

---

## Phase 5: Eclipse Setup Verification

### Step 5.1: Maven Build

In Eclipse:
1. Right-click project → **Maven → Update Project** (or press Alt+F5)
2. Wait for "BUILD SUCCESS" in console

### Step 5.2: Run Project (Test Connection)

1. Right-click project → **Run As → Spring Boot App**
2. Look for console output like:
   ```
   Started OpdBackendApplication in X.XXX seconds
   ```
3. If you see database connection errors, double-check:
   - MySQL is running (`mysql -u root -p` works?)
   - Password in `application.properties` is correct
   - Database `opd_system` exists

### Step 5.3: Stop the Application

Press **Ctrl+C** in the console or click red stop button.

---

## Phase 6: Code Structure Planning (Before You Code)

Your Java package structure will be:

```
com/opd/backend/
├── entity/              (JPA Entities)
│   ├── Patient.java
│   ├── Doctor.java
│   ├── Appointment.java
│   └── Consultation.java
├── repository/          (Spring Data Repositories)
│   ├── PatientRepository.java
│   ├── DoctorRepository.java
│   ├── AppointmentRepository.java
│   └── ConsultationRepository.java
├── service/             (Business Logic)
│   ├── PatientService.java
│   ├── AppointmentService.java
│   └── ConsultationService.java
├── controller/          (REST Endpoints)
│   ├── PatientController.java
│   ├── AppointmentController.java
│   └── ConsultationController.java
├── dto/                 (Data Transfer Objects)
│   ├── PatientDTO.java
│   ├── AppointmentDTO.java
│   └── ConsultationDTO.java
├── exception/           (Custom Exceptions)
│   ├── ResourceNotFoundException.java
│   └── BusinessLogicException.java
├── config/              (Configuration Classes)
│   └── AppConfig.java
└── OpdBackendApplication.java
```

---

## Checklist Before You Write Code

- [ ] MySQL running and `opd_system` database created with all 4 tables
- [ ] JDK 11+ installed and verified
- [ ] Spring Boot project created in Eclipse
- [ ] All 6 dependencies added (Web, JPA, MySQL Driver, Lombok, Validation, DevTools)
- [ ] `application.properties` configured with correct database URL and password
- [ ] Maven update completed successfully
- [ ] Project runs without errors (test run completed)
- [ ] Package structure understood

---

## Troubleshooting Common Issues

| Issue | Solution |
|-------|----------|
| "Unknown database 'opd_system'" | Run `CREATE DATABASE opd_system;` in MySQL shell first |
| "Access denied for user 'root'" | Check password in `application.properties` matches MySQL password |
| "No suitable driver found" | MySQL Driver dependency missing—add to pom.xml |
| "Compilation errors in Eclipse" | Right-click project → Maven → Update Project |
| "Port 8080 already in use" | Change `server.port` in `application.properties` |
| "Lombok not working (missing getters)" | Eclipse → Window → Preferences → Java → Compiler → Errors/Warnings (ensure Lombok is recognized) |

---

## What Comes Next (After Setup)

Once setup is verified:
1. Create Entity classes (JPA mapping to database tables)
2. Create Repository interfaces (CRUD operations)
3. Create Service layer (business logic)
4. Create Controller layer (REST endpoints)
5. Test with Postman

**Do NOT write controllers before entities—it breaks the dependency chain.**

---

## Additional Notes for 3-4 Hour Assignment

- **Lombok is important**: It reduces code by 60% (no getters/setters to write)
- **DTOs matter**: Never return entities directly in API responses
- **Layering matters**: Entity → Repository → Service → Controller is the standard
- **Time estimate**: Setup (30 min) + Entity/Repo (45 min) + Services (45 min) + Controllers (45 min) + Testing (30 min) = 3.5 hours
- **No frontend yet**: You're correct to focus on backend APIs first

