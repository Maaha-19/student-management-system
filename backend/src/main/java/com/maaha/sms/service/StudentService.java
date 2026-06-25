package com.maaha.sms.service;
import com.maaha.sms.model.Student;
import com.maaha.sms.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
@Service
public class StudentService {
    @Autowired private StudentRepository repo;
    public List<Student> getAll() { return repo.findAll(); }
    public Optional<Student> getById(Long id) { return repo.findById(id); }
    public Student create(Student s) { return repo.save(s); }
    public Student update(Long id, Student d) {
        Student s = repo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        s.setName(d.getName()); s.setEmail(d.getEmail());
        s.setDepartment(d.getDepartment()); s.setSemester(d.getSemester()); s.setGpa(d.getGpa());
        return repo.save(s);
    }
    public void delete(Long id) { repo.deleteById(id); }
    public List<Student> search(String name) { return repo.findByNameContainingIgnoreCase(name); }
}
