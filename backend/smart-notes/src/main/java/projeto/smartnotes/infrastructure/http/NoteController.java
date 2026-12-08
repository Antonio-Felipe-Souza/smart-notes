package projeto.smartnotes.infrastructure.http;

import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import projeto.smartnotes.application.usecase.TranscribeAndSaveUseCase;
import projeto.smartnotes.domain.note.Note;
import projeto.smartnotes.domain.note.NoteCategory;
import projeto.smartnotes.domain.note.NoteRepository;
import projeto.smartnotes.domain.note.ResourceId;

import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "http://localhost:5173")
public class NoteController {
    private final TranscribeAndSaveUseCase transcribeAndSaveUseCase;
    private final NoteRepository noteRepository;

    public NoteController(TranscribeAndSaveUseCase transcribeAndSaveUseCase, NoteRepository noteRepository) {
        this.transcribeAndSaveUseCase = transcribeAndSaveUseCase;
        this.noteRepository = noteRepository;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Note> transcription(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal Jwt jwt) throws IOException {

        var userId = new ResourceId(UUID.fromString(jwt.getSubject()));
        var note = transcribeAndSaveUseCase.execute(file.getBytes(), userId);

        return ResponseEntity.status(HttpStatusCode.valueOf(201)).body(note);
    }

    @GetMapping
    public ResponseEntity<List<Note>> findAll(
            @RequestParam(required = false) NoteCategory noteCategory,
            @AuthenticationPrincipal Jwt jwt) {

        var userId = new ResourceId(UUID.fromString(jwt.getSubject()));
        var notes = noteCategory == null
                ? noteRepository.findAll(userId)
                : noteRepository.findAllByCategory(noteCategory, userId);

        return ResponseEntity.ok(notes);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteNote(
            @PathVariable UUID id,
            @AuthenticationPrincipal Jwt jwt) {

        var userId = new ResourceId(UUID.fromString(jwt.getSubject()));
        var resourceId = new ResourceId(id);
        var existing = noteRepository.findById(resourceId)
                .filter(n -> userId.equals(n.getUserId()));

        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        noteRepository.deleteById(resourceId);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/categories")
    public ResponseEntity<List<NoteCategory>> findAllCategories(
            @AuthenticationPrincipal Jwt jwt) {

        var userId = new ResourceId(UUID.fromString(jwt.getSubject()));

        return ResponseEntity.ok(noteRepository.findAllCategories(userId));
    }

    @PatchMapping()
    public ResponseEntity<Note> updateNote (
            @RequestBody Note newNote,
            @AuthenticationPrincipal Jwt jwt) {

        var userId = new ResourceId(UUID.fromString(jwt.getSubject()));
        var existing = noteRepository.findById(newNote.getNoteId())
                .filter(n -> userId.equals(n.getUserId()));

        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        var note = new Note(
                newNote.getNoteId(),
                newNote.getTitle(),
                newNote.getNoteCategory(),
                newNote.getTranscription(),
                newNote.getCreatedAt(),
                Instant.now(),
                userId
        );

        return ResponseEntity.ok(noteRepository.update(note));
    }
}
