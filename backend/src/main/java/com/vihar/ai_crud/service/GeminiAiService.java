package com.vihar.ai_crud.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class GeminiAiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public String generateSchemaFromPrompt(String prompt) {

        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + apiKey;

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of(
                                "parts", List.of(
                                        Map.of(
                                                "text",
                                                "Convert this prompt into JSON schema.\n" +
                                                        "Return ONLY JSON with structure:\n" +
                                                        "{ \"moduleName\": \"\", \"fields\": [{\"name\":\"\",\"type\":\"\"}] }\n\n" +
                                                        "Prompt: " + prompt
                                        )
                                )
                        )
                )
        );

        try {
            Map<String, Object> response = restTemplate.postForObject(url, requestBody, Map.class);

            if (response == null || !response.containsKey("candidates")) {
                return dummySchema(prompt);
            }

            List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
            if (candidates == null || candidates.isEmpty()) {
                return dummySchema(prompt);
            }

            Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
            if (content == null || !content.containsKey("parts")) {
                return dummySchema(prompt);
            }

            List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
            if (parts == null || parts.isEmpty()) {
                return dummySchema(prompt);
            }

            Object textObj = parts.get(0).get("text");
            if (textObj == null) {
                return dummySchema(prompt);
            }

            return textObj.toString();

        } catch (HttpClientErrorException.TooManyRequests e) {
            // ✅ 429 quota exceeded
            return dummySchema(prompt);

        } catch (HttpClientErrorException.NotFound e) {
            // ✅ 404 model not found
            return dummySchema(prompt);

        } catch (Exception e) {
            // ✅ any other error
            return dummySchema(prompt);
        }
    }

    // ✅ fallback JSON schema so your SaaS still works without Gemini
    private String dummySchema(String prompt) {
        return """
        {
          "moduleName": "GeneratedModule",
          "fields": [
            { "name": "name", "type": "string" },
            { "name": "description", "type": "string" }
          ]
        }
        """;
    }
}
