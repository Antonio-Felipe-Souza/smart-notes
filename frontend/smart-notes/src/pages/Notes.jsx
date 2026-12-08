import { useEffect, useState } from 'react'
import styles from './Notes.module.css'
import { Trash2, Pencil } from 'lucide-react'
import ConfirmModal from '../components/ConfirmModal'
import EditNoteModal from '../components/EditNoteModal'

const API_URL = import.meta.env.VITE_API_URL

async function authFetch(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
    })

    if (response.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.assign('/login')
    }

    return response
}

export default function Notes() {
    const [notes, setNotes] = useState([])
    const [noteToDelete, setNoteToDelete] = useState(null)
    const [noteCategories, setNoteCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [noteToEdit, setNoteToEdit] = useState(null)

    useEffect(() => {
        async function loadNotes() {
            try {
                const url = selectedCategory
                    ? `${API_URL}/notes?noteCategory=${selectedCategory}`
                    : `${API_URL}/notes`

                const response = await authFetch(url)

                if (!response.ok) {
                    throw new Error('Erro ao buscar anotações')
                }

                const data = await response.json()

                setNotes(
                    [...data].sort((a, b) =>
                        new Date(b.createdAt) - new Date(a.createdAt)
                    )
                )

            } catch (error) {
                console.error(error)
            }
        }

        loadNotes()
    }, [selectedCategory])

    useEffect(() => {
        async function loadCategories() {
            try {
                const response = await authFetch(`${API_URL}/notes/categories`)

                if (!response.ok) {
                    throw new Error('Erro ao buscar categorias')
                }

                const categories = await response.json()
                setNoteCategories(categories)

            } catch (error) {
                console.error(error)
            }
        }

        loadCategories()
    }, [])

    async function handleDelete() {
        try {
            const response = await authFetch(
                `${API_URL}/notes/delete/${noteToDelete}`,
                { method: 'DELETE' }
            )

            if (!response.ok) {
                throw new Error('Erro ao excluir anotação.')
            }

            setNotes((prevNotes) =>
                prevNotes.filter((note) => note.noteId.uuid !== noteToDelete)
            )

            setNoteToDelete(null)

        } catch (error) {
            console.error(error)
            alert('Não foi possível excluir a anotação.')
        }
    }

    async function updateNote(updatedNote) {
        try {
            const response = await authFetch(
                `${API_URL}/notes`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        ...updatedNote,
                        noteId: noteToEdit.noteId,
                        createdAt: noteToEdit.createdAt
                    })
                }
            )

            if (!response.ok) {
                throw new Error('Erro ao atualizar anotação')
            }

            const updatedData = await response.json()

            setNotes((previousNotes) =>
                previousNotes.map((note) =>
                    note.noteId.uuid === noteToEdit.noteId.uuid
                        ? updatedData
                        : note
                )
            )

            setNoteToEdit(null)

        } catch (error) {
            console.error(error)
        }
    }

    function formatCategory(category) {
        const categories = {
            PERSONAL: 'Pessoal',
            WORK: 'Trabalho',
            STUDY: 'Estudos',
            MEETING: 'Reuniões',
            IDEAS: 'Ideias',
            TASKS: 'Tasks',
            FINANCE: 'Finanças',
            HEALTH: 'Saúde',
            TECHNOLOGY: 'Tecnologia',
            REMINDERS: 'Lembretes',
            OTHER: 'Outras',
        }

        return categories[category] || category
    }

    return (
        <main className={styles.notes}>
            <header className={styles.header}>
                <h1>Minhas anotações</h1>

                <section className={styles.filters}>
                    <span>Filtrar por</span>

                    <div className={styles.categories}>
                        <button
                            className={selectedCategory === null ? styles.active : ''}
                            onClick={() => setSelectedCategory(null)}
                        >
                            Todas
                        </button>

                        {noteCategories.map((category) => (
                            <button
                                key={category}
                                className={selectedCategory === category ? styles.active : ''}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {formatCategory(category)}
                            </button>
                        ))}
                    </div>
                </section>
            </header>

            <section className={styles.grid}>
                {notes.map((note) => (
                    <article key={note.noteId.uuid} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <span className={styles.category}>
                                {formatCategory(note.noteCategory)}
                            </span>
                            <span className={styles.date}>
                                {new Date(note.createdAt).toLocaleDateString('pt-BR')}
                            </span>
                        </div>

                        <h2>{note.title || 'Sem título'}</h2>

                        <p className={styles.transcription}>
                            {note.transcription}
                        </p>

                        <div className={styles.actions}>
                            <button
                                className={styles.editButton}
                                onClick={() => setNoteToEdit(note)}
                                title="Editar anotação"
                            >
                                <Pencil size={18} />
                            </button>
                            <button
                                className={styles.deleteButton}
                                onClick={() => setNoteToDelete(note.noteId.uuid)}
                                title="Excluir anotação"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </article>
                ))}
            </section>

            {noteToEdit && (
                <EditNoteModal
                    note={noteToEdit}
                    categories={noteCategories}
                    onCancel={() => setNoteToEdit(null)}
                    onSave={updateNote}
                />
            )}

            {noteToDelete && (
                <ConfirmModal
                    onConfirm={handleDelete}
                    onCancel={() => setNoteToDelete(null)}
                />
            )}
        </main>
    )
}