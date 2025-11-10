package com.contentgenie.service;

import com.contentgenie.model.BlogPost;
import com.contentgenie.repository.BlogPostRepository;
import com.contentgenie.dto.BlogGenerationRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BlogService {
    
    @Autowired
    private BlogPostRepository blogPostRepository;
    
    @Autowired
    private GeminiService geminiService;

    public BlogPost generateBlog(BlogGenerationRequest request) {
        String content = geminiService.generateBlogContent(
            request.getTopic(), 
            request.getTone(), 
            request.getKeywords(), 
            request.getLength()
        );
        
        String title = extractTitleFromContent(content, request.getTopic());
        
        BlogPost blogPost = new BlogPost(
            title,
            content,
            request.getTopic(),
            request.getTone(),
            request.getKeywords(),
            request.getLength()
        );
        
        return blogPostRepository.save(blogPost);
    }

    public List<BlogPost> getAllBlogs() {
        return blogPostRepository.findAll();
    }

    public Optional<BlogPost> getBlogById(String id) {
        return blogPostRepository.findById(id);
    }

    public BlogPost updateBlog(String id, BlogPost updatedBlog) {
        return blogPostRepository.findById(id)
            .map(blog -> {
                blog.setTitle(updatedBlog.getTitle());
                blog.setContent(updatedBlog.getContent());
                blog.setStatus(updatedBlog.getStatus());
                blog.setUpdatedAt(LocalDateTime.now());
                return blogPostRepository.save(blog);
            })
            .orElseThrow(() -> new RuntimeException("Blog not found"));
    }

    public void deleteBlog(String id) {
        blogPostRepository.deleteById(id);
    }

    public BlogPost regenerateBlog(String id) {
        return blogPostRepository.findById(id)
            .map(blog -> {
                BlogGenerationRequest request = new BlogGenerationRequest(
                    blog.getTopic(),
                    blog.getTone(),
                    blog.getKeywords(),
                    blog.getLength()
                );
                
                String newContent = geminiService.generateBlogContent(
                    request.getTopic(),
                    request.getTone(),
                    request.getKeywords(),
                    request.getLength()
                );
                
                blog.setContent(newContent);
                blog.setUpdatedAt(LocalDateTime.now());
                return blogPostRepository.save(blog);
            })
            .orElseThrow(() -> new RuntimeException("Blog not found"));
    }

    private String extractTitleFromContent(String content, String topic) {
        String[] lines = content.split("\n");
        for (String line : lines) {
            if (line.trim().startsWith("#") || line.length() > 10) {
                return line.replaceAll("#", "").trim();
            }
        }
        return "Blog about " + topic;
    }
}