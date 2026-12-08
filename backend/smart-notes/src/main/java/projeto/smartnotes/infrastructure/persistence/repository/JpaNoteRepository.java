package projeto.smartnotes.infrastructure.persistence.repository;

import org.springframework.stereotype.Repository;
import projeto.smartnotes.domain.note.Note;
import projeto.smartnotes.domain.note.NoteCategory;
import projeto.smartnotes.domain.note.NoteRepository;
import projeto.smartnotes.domain.note.ResourceId;
import projeto.smartnotes.infrastructure.persistence.entity.NoteEntity;

import java.util.List;
import java.util.Optional;

@Repository
public class JpaNoteRepository implements NoteRepository {
    private final NoteEntityRepository noteEntityRepository;

    public JpaNoteRepository(NoteEntityRepository noteEntityRepository) {
        this.noteEntityRepository = noteEntityRepository;
    }

    @Override
    public Note save(Note note) {
        var entity = NoteEntity.toEntity(note);
        var saved = noteEntityRepository.save(entity);

        return saved.toClass();
    }

    @Override
    public List<Note> findAll(ResourceId userId) {
        return noteEntityRepository.findAllByUserId(userId.uuid())
                .stream()
                .map(NoteEntity::toClass)
                .toList();
    }

    @Override
    public List<NoteCategory> findAllCategories(ResourceId userId) {
        return noteEntityRepository.findDistinctCategories(userId.uuid());
    }

    @Override
    public List<Note> findAllByCategory(NoteCategory noteCategory, ResourceId userId) {
        return noteEntityRepository.findAllByNoteCategoryAndUserId(noteCategory, userId.uuid())
                .stream()
                .map(NoteEntity::toClass)
                .toList();
    }

    @Override
    public Optional<Note> findById(ResourceId id) {
        var foundEntity = noteEntityRepository.findById(id.uuid());

        return foundEntity.map(entity -> entity.toClass());
    }

    @Override
    public void deleteById(ResourceId id) {
        if (!noteEntityRepository.existsById(id.uuid())) {
            throw new RuntimeException("Not found");
        }

        noteEntityRepository.deleteById(id.uuid());
    }

    @Override
    public Note update(Note newNote) {
        if (findById(newNote.getNoteId()).isEmpty()) {
            throw new RuntimeException("Note not found");
        }

        var entity = NoteEntity.toEntity(newNote);

        var updateEntity = noteEntityRepository.save(entity);

        return updateEntity.toClass();
    }
}
