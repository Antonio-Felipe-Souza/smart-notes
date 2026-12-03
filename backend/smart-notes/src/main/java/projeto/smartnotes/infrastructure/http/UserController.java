package projeto.smartnotes.infrastructure.http;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import projeto.smartnotes.application.dto.CreateUserRequest;
import projeto.smartnotes.application.dto.LoginRequest;
import projeto.smartnotes.application.dto.UserResponse;
import projeto.smartnotes.application.usecase.LoginUserUseCase;
import projeto.smartnotes.application.usecase.RegisterUserUseCase;
import projeto.smartnotes.domain.user.UserRepository;

@Controller
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    private final UserRepository userRepository;
    private final RegisterUserUseCase registerUserUseCase;
    private final LoginUserUseCase loginUserUseCase;

    public UserController(UserRepository userRepository, RegisterUserUseCase registerUserUseCase, LoginUserUseCase loginUserUseCase) {
        this.userRepository = userRepository;
        this.registerUserUseCase = registerUserUseCase;
        this.loginUserUseCase = loginUserUseCase;
    }

    @PostMapping
    public ResponseEntity<UserResponse> save(
            @RequestBody CreateUserRequest request){

        var saved = registerUserUseCase.execute(request);

        var response = new UserResponse(
                saved.getUserId().uuid(),
                saved.getName(),
                saved.getEmail(),
                saved.getCreatedAt()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@RequestBody LoginRequest request) {

        var user = loginUserUseCase.execute(request);

        var response = new UserResponse(
                user.getUserId().uuid(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );

        return ResponseEntity.ok(response);
    }
}
