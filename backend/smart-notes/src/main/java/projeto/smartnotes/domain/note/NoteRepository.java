package projeto.smartnotes.domain.note;

import java.util.List;
import java.util.Optional;

public interface NoteRepository {
    Note save(Note note);
    List<Note> findAll(ResourceId userId);
    List<NoteCategory> findAllCategories(ResourceId userId);
    List<Note> findAllByCategory(NoteCategory noteCategory, ResourceId userId);
    Optional<Note> findById(ResourceId id);
    void deleteById(ResourceId id);
    Note update(Note newNote);
}
