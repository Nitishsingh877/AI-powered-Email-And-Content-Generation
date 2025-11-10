package com.contentgenie.controller;

import com.contentgenie.model.EmailCampaign;
import com.contentgenie.service.EmailService;
import com.contentgenie.dto.EmailSuggestionRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/emails")
@CrossOrigin(origins = "http://localhost:5173")
public class EmailController {
    
    @Autowired
    private EmailService emailService;

    @PostMapping("/suggestions")
    public ResponseEntity<Map<String, String>> generateSuggestions(@RequestBody EmailSuggestionRequest request) {
        Map<String, String> suggestions = emailService.generateEmailSuggestions(request);
        return ResponseEntity.ok(suggestions);
    }

    @PostMapping("/campaigns")
    public ResponseEntity<EmailCampaign> createCampaign(@RequestBody EmailCampaign campaign) {
        EmailCampaign createdCampaign = emailService.createCampaign(campaign);
        return ResponseEntity.ok(createdCampaign);
    }

    @GetMapping("/campaigns")
    public ResponseEntity<List<EmailCampaign>> getAllCampaigns() {
        List<EmailCampaign> campaigns = emailService.getAllCampaigns();
        return ResponseEntity.ok(campaigns);
    }

    @GetMapping("/campaigns/{id}")
    public ResponseEntity<EmailCampaign> getCampaignById(@PathVariable String id) {
        return emailService.getCampaignById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/campaigns/{id}")
    public ResponseEntity<EmailCampaign> updateCampaign(@PathVariable String id, @RequestBody EmailCampaign campaign) {
        try {
            EmailCampaign updatedCampaign = emailService.updateCampaign(id, campaign);
            return ResponseEntity.ok(updatedCampaign);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/campaigns/{id}")
    public ResponseEntity<Void> deleteCampaign(@PathVariable String id) {
        emailService.deleteCampaign(id);
        return ResponseEntity.noContent().build();
    }
}