package projeto.smartnotes.application.dto;

public record CreateUserRequest(
        String name,
        String email,
        String password
) {}