import { NextResponse } from 'next/server';

export async function GET() {
    const meetings = [
        { id: 1, title: 'Консультация по проекту', date: '2026-08-15', status: 'scheduled' },
        { id: 2, title: 'Разбор багов', date: '2026-08-16', status: 'done' },
        { id: 3, title: 'Планирование релиза', date: '2026-08-20', status: 'pending' },
        { id: 4, title: 'Демо для клиента', date: '2026-08-22', status: 'scheduled' },
        { id: 5, title: 'Ретроспектива', date: '2026-08-25', status: 'pending' },
    ];

    return NextResponse.json(meetings);
}
