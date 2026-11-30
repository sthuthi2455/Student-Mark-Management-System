package com.studentmarks.service;

import com.studentmarks.entity.StudentMark;
import com.studentmarks.exception.ResourceNotFoundException;
import com.studentmarks.repository.MarkRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MarkService {
    private final MarkRepository repository;
    public MarkService(MarkRepository repository) { this.repository = repository; }

    public List<StudentMark> getAll() { return repository.findAll(); }

    public StudentMark getById(Integer id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student mark record not found with ID: " + id));
    }

    public StudentMark create(StudentMark mark) {
        mark.setStudentId(null);
        return repository.save(mark);
    }

    public StudentMark update(Integer id, StudentMark input) {
        StudentMark existing = getById(id);
        existing.setStudentName(input.getStudentName());
        existing.setSubject(input.getSubject());
        existing.setMarks(input.getMarks());
        existing.setExamDate(input.getExamDate());
        return repository.save(existing);
    }

    public void delete(Integer id) {
        StudentMark existing = getById(id);
        repository.delete(existing);
    }

    public List<StudentMark> byThreshold(Integer minMarks) {
        return repository.findByMarksGreaterThanEqual(minMarks);
    }

    public List<StudentMark> bySubject(String subject) {
        return repository.findBySubjectIgnoreCase(subject.trim());
    }

    public List<StudentMark> topScorers(Integer limit) {
        return repository.findAllByOrderByMarksDesc(PageRequest.of(0, limit));
    }
}
