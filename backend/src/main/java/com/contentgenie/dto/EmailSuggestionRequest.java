package com.contentgenie.dto;

public class EmailSuggestionRequest {
    private String campaignType;
    private String targetAudience;
    private String product;

    public EmailSuggestionRequest() {}

    public String getCampaignType() { return campaignType; }
    public void setCampaignType(String campaignType) { this.campaignType = campaignType; }

    public String getTargetAudience() { return targetAudience; }
    public void setTargetAudience(String targetAudience) { this.targetAudience = targetAudience; }

    public String getProduct() { return product; }
    public void setProduct(String product) { this.product = product; }
}