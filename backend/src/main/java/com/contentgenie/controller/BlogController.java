package com.contentgenie.controller;

import com.contentgenie.model.BlogPost;
import com.contentgenie.service.BlogService;
import com.contentgenie.dto.BlogGenerationRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/blogs")
@CrossOrigin(origins = "http://localhost:5173")
public class BlogController {
    
    @Autowired
    private BlogService blogService;

    @PostMapping("/generate")
    public ResponseEntity<BlogPost> generateBlog(@RequestBody BlogGenerationRequest request) {
        BlogPost blog = blogService.generateBlog(request);
        return ResponseEntity.ok(blog);
    }

    @GetMapping
    public ResponseEntity<List<BlogPost>> getAllBlogs() {
        List<BlogPost> blogs = blogService.getAllBlogs();
        return ResponseEntity.ok(blogs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getBlogById(@PathVariable String id) {
        return blogService.getBlogById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> updateBlog(@PathVariable String id, @RequestBody BlogPost blog) {
        try {
            BlogPost updatedBlog = blogService.updateBlog(id, blog);
            return ResponseEntity.ok(updatedBlog);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBlog(@PathVariable String id) {
        blogService.deleteBlog(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/regenerate")
    public ResponseEntity<BlogPost> regenerateBlog(@PathVariable String id) {
        try {
            BlogPost regeneratedBlog = blogService.regenerateBlog(id);
            return ResponseEntity.ok(regeneratedBlog);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}