package com.sampada.students.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*") // allow frontend to call API
public class StudentRestController {

    // In-memory store: Map of ID -> student
    private final Map<Long, StudentDto> store = new LinkedHashMap<>();
    private final AtomicLong idGen = new AtomicLong(1);

    // DTO class for students
    public static class StudentDto {
        public Long id;
        public String rollNumber;
        public String firstName;
        public String lastName;
        public String email;
        public String course;

        public StudentDto() {}  // default constructor

        public StudentDto(Long id, String rollNumber, String firstName, String lastName, String email, String course) {
            this.id = id;
            this.rollNumber = rollNumber;
            this.firstName = firstName;
            this.lastName = lastName;
            this.email = email;
            this.course = course;
        }
    }

    // Get all students
    @GetMapping
    public List<StudentDto> getAllStudents() {
        return new ArrayList<>(store.values());
    }

    // Add a student
    @PostMapping
    public StudentDto addStudent(@RequestBody StudentDto input) {
        long id = idGen.getAndIncrement();
        StudentDto s = new StudentDto(id, input.rollNumber, input.firstName, input.lastName, input.email, input.course);
        store.put(id, s);
        return s;
    }

    // Delete a student by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        StudentDto removed = store.remove(id);
        if (removed == null) return ResponseEntity.notFound().build();
        return ResponseEntity.noContent().build();
    }
}
