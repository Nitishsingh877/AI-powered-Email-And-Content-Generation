package com.contentgenie.repository;

import com.contentgenie.model.EmailCampaign;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EmailCampaignRepository extends MongoRepository<EmailCampaign, String> {
    List<EmailCampaign> findByStatus(String status);
}