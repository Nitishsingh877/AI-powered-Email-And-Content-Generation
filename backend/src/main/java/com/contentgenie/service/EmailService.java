package com.contentgenie.service;

import com.contentgenie.model.EmailCampaign;
import com.contentgenie.repository.EmailCampaignRepository;
import com.contentgenie.dto.EmailSuggestionRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@Service
public class EmailService {
    
    @Autowired
    private EmailCampaignRepository emailCampaignRepository;
    
    @Autowired
    private GeminiService geminiService;

    public Map<String, String> generateEmailSuggestions(EmailSuggestionRequest request) {
        Map<String, String> suggestions = new HashMap<>();
        
        String subjects = geminiService.generateEmailSubject(
            request.getCampaignType(),
            request.getTargetAudience(),
            request.getProduct()
        );
        
        String content = geminiService.generateEmailContent(
            subjects.split("\n")[0],
            request.getCampaignType(),
            request.getTargetAudience()
        );
        
        suggestions.put("subjects", subjects);
        suggestions.put("content", content);
        
        return suggestions;
    }

    public EmailCampaign createCampaign(EmailCampaign campaign) {
        return emailCampaignRepository.save(campaign);
    }

    public List<EmailCampaign> getAllCampaigns() {
        return emailCampaignRepository.findAll();
    }

    public Optional<EmailCampaign> getCampaignById(String id) {
        return emailCampaignRepository.findById(id);
    }

    public EmailCampaign updateCampaign(String id, EmailCampaign updatedCampaign) {
        return emailCampaignRepository.findById(id)
            .map(campaign -> {
                campaign.setName(updatedCampaign.getName());
                campaign.setSubject(updatedCampaign.getSubject());
                campaign.setContent(updatedCampaign.getContent());
                campaign.setTemplate(updatedCampaign.getTemplate());
                campaign.setRecipients(updatedCampaign.getRecipients());
                campaign.setStatus(updatedCampaign.getStatus());
                return emailCampaignRepository.save(campaign);
            })
            .orElseThrow(() -> new RuntimeException("Campaign not found"));
    }

    public void deleteCampaign(String id) {
        emailCampaignRepository.deleteById(id);
    }
}