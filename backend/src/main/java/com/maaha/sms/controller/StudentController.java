package com.maaha.sms.controller;
import com.maaha.sms.model.Student;
import com.maaha.sms.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/students") @CrossOrigin(origins="http://localhost:3000")
public class StudentController {
    @Autowired private StudentService service;
    @GetMapping public List<Student> getAll() { return service.getAll(); }
    @GetMapping("/{id}") public ResponseEntity<Student> getById(@PathVariable Long id) {
        return service.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public Student create(@RequestBody Student s) { return service.create(s); }
    @PutMapping("/{id}") public ResponseEntity<Student> update(@PathVariable Long id, @RequestBody Student s) {
        return ResponseEntity.ok(service.update(id, s));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }
    @GetMapping("/search") public List<Student> search(@RequestParam String name) { return service.search(name); }
}
