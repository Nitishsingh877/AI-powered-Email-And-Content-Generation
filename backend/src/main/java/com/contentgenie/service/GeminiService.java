package com.contentgenie.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GeminiService {
    
    private final ChatClient chatClient;
    
    public GeminiService(ChatClient chatClient) {
        this.chatClient = chatClient;
    }

    public String generateBlogContent(String topic, String tone, List<String> keywords, Integer length) {
        String prompt = buildBlogPrompt(topic, tone, keywords, length);
        return callGeminiAPI(prompt);
    }

    public String generateEmailSubject(String campaignType, String targetAudience, String product) {
        String prompt = String.format(
            "Generate 3 compelling email subject lines for a %s campaign targeting %s for product: %s. Make them engaging and click-worthy.",
            campaignType, targetAudience, product
        );
        return callGeminiAPI(prompt);
    }

    public String generateEmailContent(String subject, String campaignType, String targetAudience) {
        String prompt = String.format(
            "Write email content for subject: '%s'. Campaign type: %s, Target audience: %s. Include compelling copy and clear call-to-action.",
            subject, campaignType, targetAudience
        );
        return callGeminiAPI(prompt);
    }

    private String buildBlogPrompt(String topic, String tone, List<String> keywords, Integer length) {
        return String.format(
            "Write an SEO-optimized blog post about '%s' in a %s tone. " +
            "Include these keywords naturally: %s. " +
            "Target length: %d words. " +
            "Include proper headings, meta description, and engaging content.",
            topic, tone, String.join(", ", keywords), length
        );
    }

    private String callGeminiAPI(String prompt) {
        try {
            return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
        } catch (Exception e) {
            return "Error generating content. Please check your Google Cloud credentials and configuration.";
        }
    }
}