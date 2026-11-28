import { useState, useEffect, ChangeEvent, KeyboardEvent } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;
    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    useEffect(() => {
        setItems(initialData);
    }, [initialData]);

    const sortedItems = [...items].sort((a, b) => {
        if (sorting === 'ASC') {
            return a.id - b.id;
        } else {
            return b.id - a.id;
        }
    });

    const handleStartEdit = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEditValue(e.target.value);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, id: number) => {
        if (e.key === 'Enter') {
            saveEdit(id);
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    };

    const saveEdit = (id: number) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, name: editValue } : item,
            ),
        );
        setEditingId(null);
    };

    const cancelEdit = () => {
        setEditingId(null);
    };

    return (
        <ul>
            {sortedItems.map((item) => (
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            type="text"
                            value={editValue}
                            onChange={handleChange}
                            onKeyDown={(e) => handleKeyDown(e, item.id)}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => handleStartEdit(item)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
