package projeto.smartnotes.infrastructure.persistence.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import projeto.smartnotes.infrastructure.persistence.entity.UserEntity;

import java.util.Optional;
import java.util.UUID;

public interface UserEntityRepository extends JpaRepository<UserEntity, UUID> {
    Optional<UserEntity> findByEmail(String email);
}
