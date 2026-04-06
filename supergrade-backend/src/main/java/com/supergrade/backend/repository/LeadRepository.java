package com.supergrade.backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.supergrade.backend.model.Lead;

public interface LeadRepository extends MongoRepository<Lead, String> {
}
