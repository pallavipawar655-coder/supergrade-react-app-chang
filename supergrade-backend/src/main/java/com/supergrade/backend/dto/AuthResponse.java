package com.supergrade.backend.dto;

import com.supergrade.backend.model.User;

public class AuthResponse {

    private String id;
    private String name;
    private String email;
    private String message;

    public AuthResponse() {}

    public AuthResponse(User user, String message) {
        this.id = user.getId();
        this.name = user.getName();
        this.email = user.getEmail();
        this.message = message;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
