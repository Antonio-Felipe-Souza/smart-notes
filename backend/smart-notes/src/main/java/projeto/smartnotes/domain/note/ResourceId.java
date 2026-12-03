package projeto.smartnotes.domain.note;

import java.util.UUID;

public record ResourceId(UUID uuid) {
    public ResourceId() {
        this(UUID.randomUUID());
    }
}
