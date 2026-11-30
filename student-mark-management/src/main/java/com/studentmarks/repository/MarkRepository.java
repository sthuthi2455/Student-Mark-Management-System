package com.studentmarks.repository;

import com.studentmarks.entity.StudentMark;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarkRepository extends JpaRepository<StudentMark, Integer> {
    List<StudentMark> findByMarksGreaterThanEqual(Integer minMarks);
    List<StudentMark> findBySubjectIgnoreCase(String subject);
    List<StudentMark> findAllByOrderByMarksDesc(Pageable pageable);
}
