package projeto.smartnotes.application.dto;

public record LoginResponse(
        String token,
        UserResponse user
) {}