package projeto.smartnotes.application.usecase;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import projeto.smartnotes.application.dto.CreateUserRequest;
import projeto.smartnotes.domain.user.User;
import projeto.smartnotes.domain.user.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class RegisterUserUseCase {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public RegisterUserUseCase(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User execute(CreateUserRequest request) {

        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email já cadastrado");
        }

        var encryptedPassword = passwordEncoder.encode(request.password());

        var user = new User(
                request.name(),
                request.email(),
                encryptedPassword
        );

        return userRepository.save(user);
    }
}