package projeto.smartnotes.infrastructure.persistence.repository;

import org.springframework.stereotype.Repository;
import projeto.smartnotes.domain.user.User;
import projeto.smartnotes.domain.user.UserRepository;
import projeto.smartnotes.infrastructure.persistence.entity.UserEntity;

import java.util.Optional;

@Repository
public class JpaUserRepository implements UserRepository {
    private final UserEntityRepository userEntityRepository;

    public JpaUserRepository(UserEntityRepository userEntityRepository) {
        this.userEntityRepository = userEntityRepository;
    }


    @Override
    public User save(User user) {
        var entity = UserEntity.toEntity(user);
        var saved = userEntityRepository.save(entity);

        return saved.toClass();
    }

    @Override
    public Optional<User> findByEmail(String email) {
        var entity = userEntityRepository.findByEmail(email);

        return entity.map(UserEntity::toClass);
    }
}
