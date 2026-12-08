package projeto.smartnotes.domain.note;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Getter
@AllArgsConstructor
@NoArgsConstructor
public class Note {
    private ResourceId noteId;
    private String title;
    private NoteCategory noteCategory;
    private String transcription;
    private Instant createdAt;
    private Instant updatedAt;

    private ResourceId userId;

    public Note(String title, NoteCategory noteCategory, String transcription, ResourceId userId) {
        this.noteId = new ResourceId();
        this.title = title;
        this.noteCategory = noteCategory;
        this.transcription = transcription;
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();
        this.userId = userId;
    }
}