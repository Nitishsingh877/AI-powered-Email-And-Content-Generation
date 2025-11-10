package com.contentgenie.repository;

import com.contentgenie.model.BlogPost;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BlogPostRepository extends MongoRepository<BlogPost, String> {
    List<BlogPost> findByStatus(String status);
    List<BlogPost> findByTopicContainingIgnoreCase(String topic);
}