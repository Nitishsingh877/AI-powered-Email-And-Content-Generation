package com.contentgenie.dto;

import java.util.List;

public class BlogGenerationRequest {
    private String topic;
    private String tone;
    private List<String> keywords;
    private Integer length;

    public BlogGenerationRequest() {}

    public BlogGenerationRequest(String topic, String tone, List<String> keywords, Integer length) {
        this.topic = topic;
        this.tone = tone;
        this.keywords = keywords;
        this.length = length;
    }

    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }

    public String getTone() { return tone; }
    public void setTone(String tone) { this.tone = tone; }

    public List<String> getKeywords() { return keywords; }
    public void setKeywords(List<String> keywords) { this.keywords = keywords; }

    public Integer getLength() { return length; }
    public void setLength(Integer length) { this.length = length; }
}