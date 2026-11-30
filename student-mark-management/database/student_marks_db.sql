CREATE DATABASE IF NOT EXISTS student_marks_db;
USE student_marks_db;

CREATE TABLE IF NOT EXISTS StudentMarks (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    StudentName VARCHAR(100) NOT NULL,
    Subject VARCHAR(50) NOT NULL,
    Marks INT NOT NULL CHECK (Marks BETWEEN 0 AND 100),
    ExamDate DATE NOT NULL
);

-- Optional sample rows for initial demonstration. Remove these INSERT statements
-- if you want to start with an empty database.
INSERT INTO StudentMarks (StudentName, Subject, Marks, ExamDate) VALUES
('Ananya Rao', 'Database Management', 88, '2026-11-20'),
('Rahul Shetty', 'Computer Networks', 76, '2026-11-21'),
('Meera Nair', 'Operating Systems', 94, '2026-11-22'),
('Arjun Kumar', 'Database Management', 35, '2026-11-20');
