package com.studentmarks.controller;

import com.studentmarks.entity.StudentMark;
import com.studentmarks.service.MarkService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/marks")
@Validated
@CrossOrigin
public class MarkController {
    private final MarkService service;
    public MarkController(MarkService service) { this.service = service; }

    @GetMapping
    public List<StudentMark> getAll() { return service.getAll(); }

    @GetMapping("/{studentId}")
    public StudentMark getById(@PathVariable Integer studentId) { return service.getById(studentId); }

    @PostMapping
    public ResponseEntity<StudentMark> create(@Valid @RequestBody StudentMark mark) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(mark));
    }

    @PutMapping("/{studentId}")
    public StudentMark update(@PathVariable Integer studentId, @Valid @RequestBody StudentMark mark) {
        return service.update(studentId, mark);
    }

    @DeleteMapping("/{studentId}")
    public ResponseEntity<Void> delete(@PathVariable Integer studentId) {
        service.delete(studentId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/threshold")
    public List<StudentMark> threshold(@RequestParam @Min(0) @Max(100) Integer minMarks) {
        return service.byThreshold(minMarks);
    }

    @GetMapping("/reports/subject")
    public List<StudentMark> subject(@RequestParam @NotBlank String subject) {
        return service.bySubject(subject);
    }

    @GetMapping("/reports/top")
    public List<StudentMark> top(@RequestParam(defaultValue = "5") @Min(1) @Max(100) Integer limit) {
        return service.topScorers(limit);
    }
}
