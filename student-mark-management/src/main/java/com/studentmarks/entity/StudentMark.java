
package com.studentmarks.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

@Entity
@Table(name = "StudentMarks")
public class StudentMark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "StudentID")
    private Integer studentId;

    @NotBlank(message = "Student name is required")
    @Size(max = 100, message = "Student name must be at most 100 characters")
    @Pattern(regexp = "^[\\p{L} ]+$",
             message = "Name must contain only alphabets and spaces")
    @Column(name = "StudentName", nullable = false, length = 100)
    private String studentName;

    @NotBlank(message = "Subject is required")
    @Column(name = "Subject", nullable = false, length = 50)
    private String subject;

    @NotNull(message = "Marks are required")
    @Min(value = 0, message = "Marks cannot be less than 0")
    @Max(value = 100, message = "Marks cannot be greater than 100")
    @Column(name = "Marks", nullable = false)
    private Integer marks;

    @NotNull(message = "Exam date is required")
    @PastOrPresent(message = "Future exam dates are not allowed")
    @Column(name = "ExamDate", nullable = false)
    private LocalDate examDate;

    public StudentMark() {}

    public Integer getStudentId() {
        return studentId;
    }

    public void setStudentId(Integer studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }

    public LocalDate getExamDate() {
        return examDate;
    }

    public void setExamDate(LocalDate examDate) {
        this.examDate = examDate;
    }
}
