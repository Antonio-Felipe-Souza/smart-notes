
import { useState } from 'react'
import styles from './EditNoteModal.module.css'

function formatCategory(category) {
    const categories = {
        FINANCE: 'Finanças',
        STUDY: 'Estudos',
        WORK: 'Trabalho',
        PERSONAL: 'Pessoal'
    }

    return categories[category] || category
}

export default function EditNoteModal({ note, categories, onSave, onCancel }) {
    const [title, setTitle] = useState(note.title)
    const [noteCategory, setNoteCategory] = useState(note.noteCategory)
    const [transcription, setTranscription] = useState(note.transcription)

    function handleSubmit(event) {
        event.preventDefault()

        onSave({
            title,
            noteCategory,
            transcription
        })
    }

    return (
        <div className={styles.overlay} onClick={onCancel}>
            <div
                className={styles.modal}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-note-title"
            >
                <h2 id="edit-note-title">Editar anotação</h2>

                <form onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label htmlFor="title">Título</label>
                        <input
                            id="title"
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="category">Categoria</label>
                        <select
                            id="category"
                            value={noteCategory}
                            onChange={(event) => setNoteCategory(event.target.value)}
                            required
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {formatCategory(category)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="transcription">Conteúdo</label>
                        <textarea
                            id="transcription"
                            value={transcription}
                            onChange={(event) => setTranscription(event.target.value)}
                            rows={6}
                            required
                        />
                    </div>

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={onCancel}
                        >
                            Cancelar
                        </button>

                        <button type="submit" className={styles.saveButton}>
                            Salvar alterações
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}