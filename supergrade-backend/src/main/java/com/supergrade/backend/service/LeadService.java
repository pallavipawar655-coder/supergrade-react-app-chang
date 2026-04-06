package com.supergrade.backend.service;

import java.time.Instant;
import java.util.List;

import org.springframework.stereotype.Service;

import com.supergrade.backend.dto.LeadRequest;
import com.supergrade.backend.model.Lead;
import com.supergrade.backend.repository.LeadRepository;

@Service
public class LeadService {

    private final LeadRepository leadRepository;

    public LeadService(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    public Lead createLead(LeadRequest request) {
        Lead lead = new Lead();
        lead.setName(safeTrim(request.getName()));
        String email = safeTrim(request.getEmail());
        if (email != null) {
            lead.setEmail(email.toLowerCase());
        }
        lead.setPhone(safeTrim(request.getPhone()));
        lead.setCountryCode(defaultValue(safeTrim(request.getCountryCode()), "+91"));
        lead.setWebsite(safeTrim(request.getWebsite()));
        lead.setSource(defaultValue(safeTrim(request.getSource()), "unknown"));
        lead.setMessage(safeTrim(request.getMessage()));
        lead.setCreatedAt(Instant.now());
        return leadRepository.save(lead);
    }

    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    private String safeTrim(String value) {
        return value == null ? null : value.trim();
    }

    private String defaultValue(String value, String fallback) {
        return (value == null || value.isBlank()) ? fallback : value;
    }
}
