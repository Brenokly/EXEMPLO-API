package com.example.demo.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Task;
import com.example.demo.repository.TaskRepository;
import com.example.demo.utils.dto.TaskRequestDTO;

@Service
public class TaskService {

    private final TaskRepository repository;

    // Injeção de dependência via construtor (Boa prática recomendada)
    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    public List<Task> findAllTasks() {
        return repository.findAll();
    }

    public Task createTask(TaskRequestDTO dto) {
        Task task = new Task();
        task.setTitle(dto.title());
        task.setCompleted(dto.completed());
        return repository.save(task);
    }

    public Optional<Task> updateTask(Long id, TaskRequestDTO dto) {
        return repository.findById(id).map(task -> {
            if (dto.title() != null && !dto.title().isBlank()) {
                task.setTitle(dto.title());
            }
            task.setCompleted(dto.completed());
            return repository.save(task);
        });
    }

    public boolean deleteTask(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
