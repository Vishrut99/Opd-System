# OPD Backend - Complete Folder Structure & File Paths

## Step 1: What Eclipse Creates (After Spring Boot Project)

When you create the Spring Boot project named `opd-backend`, Eclipse creates this structure:

```
opd-backend/                          ← Project Root Folder
│
├── src/                              ← Source Code Folder
│   ├── main/
│   │   ├── java/
│   │   │   └── com/opd/backend/      ← Main Package (Create classes here)
│   │   │       └── OpdBackendApplication.java  (Already created)
│   │   │
│   │   └── resources/                ← Configuration Files Go Here
│   │       ├── application.properties ← DATABASE CONFIG FILE (MODIFY THIS)
│   │       ├── application.yml
│   │       └── static/
│   │       └── templates/
│   │
│   └── test/
│       └── java/
│
├── pom.xml                           ← Maven Dependencies File (VERIFY THIS)
├── .gitignore
├── README.md
└── target/                           ← Compiled output (Auto-generated, ignore)
```

---

## Step 2: Create This Exact Folder Structure in Project

After Spring Boot project is created, your `src/main/java/com/opd/backend/` folder should have these subfolders:

```
opd-backend/src/main/java/com/opd/backend/
│
├── entity/              ← JPA Entity Classes (Models mapping to DB tables)
├── repository/          ← Spring Data Repository Interfaces (Database operations)
├── service/             ← Business Logic Layer
├── controller/          ← REST API Endpoints
├── dto/                 ← Data Transfer Objects (API request/response)
├── exception/           ← Custom Exception Classes
├── config/              ← Configuration Classes
└── OpdBackendApplication.java  (Already exists, don't touch)
```

### How to Create These Folders in Eclipse:

1. Right-click on `src/main/java/com/opd/backend/`
2. Select **New → Package**
3. Type package name (e.g., `com.opd.backend.entity`)
4. Repeat for each folder

**Or manually create them:**
- Right-click `com.opd.backend`
- **New → Folder** → Name it `entity`
- Repeat for other folders

After creation, your folder tree looks like:

```
com/opd/backend/
├── entity/
│   ├── Patient.java
│   ├── Doctor.java
│   ├── Appointment.java
│   └── Consultation.java
├── repository/
│   ├── PatientRepository.java
│   ├── DoctorRepository.java
│   ├── AppointmentRepository.java
│   └── ConsultationRepository.java
├── service/
│   ├── PatientService.java
│   ├── AppointmentService.java
│   └── ConsultationService.java
├── controller/
│   ├── PatientController.java
│   ├── AppointmentController.java
│   └── ConsultationController.java
├── dto/
│   ├── PatientDTO.java
│   ├── AppointmentDTO.java
│   ├── AppointmentRequestDTO.java
│   └── ConsultationDTO.java
├── exception/
│   ├── ResourceNotFoundException.java
│   └── BadRequestException.java
├── config/
│   └── AppConfig.java
│
└── OpdBackendApplication.java
```

---

## Step 3: Database Configuration File (IMPORTANT)

### File Location: `src/main/resources/application.properties`

This is the **EXACT PATH** in your project:

```
opd-backend/
└── src/
    └── main/
        └── resources/
            └── application.properties    ← EDIT THIS FILE
```

### How to Find & Edit in Eclipse:

1. Open Eclipse Project Explorer (Left sidebar)
2. Navigate: `opd-backend → src → main → resources → application.properties`
3. Double-click to open it
4. Delete ALL existing content
5. Paste this configuration:

```properties
# ===========================
# SERVER CONFIGURATION
# ===========================
server.port=8080
server.servlet.context-path=/api

# ===========================
# DATABASE CONFIGURATION (CRITICAL)
# ===========================
spring.datasource.url=jdbc:mysql://localhost:3306/opd_system
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# ===========================
# JPA/HIBERNATE CONFIGURATION
# ===========================
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.jdbc.batch_size=20
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true

# ===========================
# LOGGING CONFIGURATION
# ===========================
logging.level.root=INFO
logging.level.com.opd.backend=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# ===========================
# APPLICATION DETAILS
# ===========================
spring.application.name=OPD Backend System
```

**CRITICAL CHANGE YOU MUST MAKE:**
- Replace `your_mysql_password` with your actual MySQL password
- Example: If your password is `admin123`, it should be:
  ```properties
  spring.datasource.password=admin123
  ```

### Save the File:
- Press **Ctrl+S** (or File → Save)
- You should see the file tab no longer has a dot indicator (meaning it's saved)

---

## Step 4: Maven Dependencies Configuration

### File Location: `pom.xml`

This is at the **ROOT** of your project:

```
opd-backend/
└── pom.xml    ← THIS FILE (in project root, NOT in src folder)
```

### How to Find & Edit in Eclipse:

1. Project Explorer → Right-click `opd-backend` (the project name)
2. Select **Open → pom.xml** (or double-click `pom.xml` in Project Explorer)
3. You'll see XML content

### Verify These Sections Exist:

#### Section 1: Properties (usually at top)
```xml
<properties>
    <java.version>17</java.version>
    <maven.compiler.source>17</maven.compiler.source>
    <maven.compiler.target>17</maven.compiler.target>
</properties>
```

#### Section 2: Dependencies (in `<dependencies>` block)
Make sure these exist:

```xml
<dependencies>
    <!-- Spring Boot Web Starter -->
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

    <!-- Spring Boot Test -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>
```

#### Section 3: Build (at bottom)
```xml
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
```

### If Dependencies Are Missing:

**Add them manually** between the `<dependencies>` and `</dependencies>` tags.

### After Editing pom.xml:

1. **Save the file** (Ctrl+S)
2. Right-click `opd-backend` project → **Maven → Update Project** (or press Alt+F5)
3. Wait for Maven to download all dependencies (check bottom right for progress)
4. You should see "BUILD SUCCESS" in the console

---

## Step 5: Database Schema Files (Optional Organization)

If you want to keep SQL files organized in your project, create:

```
opd-backend/
└── database/                    ← New folder (optional, for SQL scripts)
    ├── schema.sql              ← All CREATE TABLE statements
    └── sample_data.sql         ← Sample doctors, patients, etc.
```

### How to Create:
1. Right-click project root (`opd-backend`)
2. **New → Folder** → Name it `database`
3. Right-click `database` folder → **New → File** → `schema.sql`
4. Copy your SQL statements there

**But this is optional**—you already have the SQL to run in MySQL shell.

---

## Step 6: Running & Testing the Setup

### To Run the Application:

1. Right-click `opd-backend` project
2. **Run As → Spring Boot App**
3. Look in console for:
   ```
   Started OpdBackendApplication in X.XXX seconds
   ```

### If You See Database Connection Error:

```
Exception: java.sql.SQLException: Access denied for user 'root'@'localhost'
```

**Fix:**
- Check MySQL is running
- Verify password in `application.properties` is correct
- Check database `opd_system` exists: Run `SHOW DATABASES;` in MySQL shell

### If You See "Unknown database 'opd_system'":

**Fix:**
- Open MySQL shell
- Run:
  ```sql
  CREATE DATABASE opd_system;
  USE opd_system;
  ```
- Paste all the SQL from the setup guide

---

## Complete File Path Summary

| What | File Path | Purpose |
|------|-----------|---------|
| **Database Config** | `opd-backend/src/main/resources/application.properties` | MySQL connection settings |
| **Maven Config** | `opd-backend/pom.xml` | Dependencies and build settings |
| **Entity Classes** | `opd-backend/src/main/java/com/opd/backend/entity/` | Database table models |
| **Repository** | `opd-backend/src/main/java/com/opd/backend/repository/` | Database CRUD operations |
| **Service** | `opd-backend/src/main/java/com/opd/backend/service/` | Business logic |
| **Controller** | `opd-backend/src/main/java/com/opd/backend/controller/` | REST API endpoints |
| **DTO** | `opd-backend/src/main/java/com/opd/backend/dto/` | Request/Response objects |
| **Main App** | `opd-backend/src/main/java/com/opd/backend/OpdBackendApplication.java` | Spring Boot entry point |

---

## Checklist Before Writing Code

- [ ] `opd_system` database created in MySQL with all 4 tables
- [ ] `application.properties` configured with correct database URL and password
- [ ] `pom.xml` has all 6 dependencies
- [ ] Folder structure created: `entity/`, `repository/`, `service/`, `controller/`, `dto/`, `exception/`, `config/`
- [ ] Maven update completed (BUILD SUCCESS in console)
- [ ] Application runs without errors (Start → See "Started OpdBackendApplication")
- [ ] No database connection errors in console

---

## Next Steps (After Setup Verified)

Once everything is running:

1. Create `entity/Patient.java` first (maps to `patients` table)
2. Create `entity/Doctor.java`
3. Create `entity/Appointment.java`
4. Create `entity/Consultation.java`
5. Create corresponding `repository/` interfaces
6. Create `service/` classes for business logic
7. Create `controller/` classes for REST endpoints

**Do NOT skip this order—it matters for Spring's dependency injection.**

