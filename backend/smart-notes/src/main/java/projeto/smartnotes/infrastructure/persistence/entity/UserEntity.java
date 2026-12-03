package projeto.smartnotes.infrastructure.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.jetbrains.annotations.NotNull;
import projeto.smartnotes.domain.note.ResourceId;
import projeto.smartnotes.domain.user.User;

import java.time.Instant;
import java.util.UUID;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserEntity {
    @Id
    private UUID userId;
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;
    private Instant createdAt;

    public static UserEntity toEntity(User user){
        return new UserEntity(
                user.getUserId().uuid(),
                user.getName(),
                user.getEmail(),
                user.getPassword(),
                user.getCreatedAt()
        );
    }

    public User toClass(){
        return new User(
                new ResourceId(this.userId),
                this.name,
                this.email,
                this.password,
                this.createdAt
        );
    }
}
