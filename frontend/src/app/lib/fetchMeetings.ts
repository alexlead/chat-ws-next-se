export async function fetchMeetings() {
    const res = await fetch('http://localhost:3000/api/meetings', {
        cache: 'no-store',
    });
    if (!res.ok) throw new Error('Ошибка загрузки встреч');
    return res.json();
}
