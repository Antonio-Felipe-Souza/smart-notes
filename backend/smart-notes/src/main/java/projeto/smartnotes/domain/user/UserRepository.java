package projeto.smartnotes.domain.user;

import org.springframework.stereotype.Repository;
import projeto.smartnotes.domain.note.ResourceId;

import java.util.Optional;

public interface UserRepository {
    User save(User user);
    Optional<User> findByEmail(String email);
}
