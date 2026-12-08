const API_URL = import.meta.env.VITE_API_URL

export async function processAudio(audio, name) {
    const formData = new FormData()

    formData.append('file', audio, name)

    const response = await fetch(`${API_URL}/notes`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
    })

    if (response.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.assign('/login')
        throw new Error('Sessão expirada. Entre novamente.')
    }

    if (!response.ok) {
        throw new Error('Erro ao processar áudio.')
    }

     return 'Áudio processado e salvo nas suas anotações!'
}