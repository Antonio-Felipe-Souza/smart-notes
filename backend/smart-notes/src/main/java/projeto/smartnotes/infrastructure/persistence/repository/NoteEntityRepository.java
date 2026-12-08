package projeto.smartnotes.infrastructure.persistence.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import projeto.smartnotes.domain.note.NoteCategory;
import projeto.smartnotes.infrastructure.persistence.entity.NoteEntity;

import java.util.List;
import java.util.UUID;

public interface NoteEntityRepository extends JpaRepository<NoteEntity, UUID> {
    List<NoteEntity> findAllByNoteCategory(NoteCategory noteCategory);

//    @Query("SELECT DISTINCT n.noteCategory FROM NoteEntity n")
//    List<NoteCategory> findDistinctCategories();

    List<NoteEntity> findAllByUserId(UUID userId);

    List<NoteEntity> findAllByNoteCategoryAndUserId(NoteCategory noteCategory, UUID userId);

    @Query("SELECT DISTINCT n.noteCategory FROM NoteEntity n WHERE n.userId = :userId")
    List<NoteCategory> findDistinctCategories(@Param("userId") UUID userId);
}
