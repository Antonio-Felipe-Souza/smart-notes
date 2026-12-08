package projeto.smartnotes.infrastructure.http;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import projeto.smartnotes.application.dto.CreateUserRequest;
import projeto.smartnotes.application.dto.LoginRequest;
import projeto.smartnotes.application.dto.LoginResponse;
import projeto.smartnotes.application.dto.UserResponse;
import projeto.smartnotes.application.usecase.LoginUserUseCase;
import projeto.smartnotes.application.usecase.RegisterUserUseCase;
import projeto.smartnotes.domain.user.User;
import projeto.smartnotes.infrastructure.security.TokenService;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    private final RegisterUserUseCase registerUserUseCase;
    private final LoginUserUseCase loginUserUseCase;
    private final TokenService tokenService;

    public UserController(RegisterUserUseCase registerUserUseCase,
                          LoginUserUseCase loginUserUseCase,
                          TokenService tokenService) {
        this.registerUserUseCase = registerUserUseCase;
        this.loginUserUseCase = loginUserUseCase;
        this.tokenService = tokenService;
    }

    @PostMapping
    public ResponseEntity<UserResponse> save(@Valid @RequestBody CreateUserRequest request) {
        var saved = registerUserUseCase.execute(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        var user = loginUserUseCase.execute(request);
        var token = tokenService.generate(user);

        return ResponseEntity.ok(new LoginResponse(token, toResponse(user)));
    }

    private UserResponse toResponse(User user) {
        return new UserResponse(
                user.getUserId().uuid(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );
    }
}