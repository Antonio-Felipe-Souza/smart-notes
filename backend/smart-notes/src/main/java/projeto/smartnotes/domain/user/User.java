package projeto.smartnotes.domain.user;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import projeto.smartnotes.domain.note.ResourceId;

import java.time.Instant;

@Getter
@AllArgsConstructor
@NoArgsConstructor
public class User {
    private ResourceId userId;
    private String name;
    private String email;
    private String password;
    private Instant createdAt;

    public User(String name, String email, String password) {
        this.userId = new ResourceId();
        this.name = name;
        this.email = email;
        this.password = password;
        this.createdAt = Instant.now();
    }
}
