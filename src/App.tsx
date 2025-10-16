import { useEffect, useState } from 'react';

type Item = { id: number; name: string; createdAt: string };

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    (async () => setItems(await window.api.items.list()))();
  }, []);

  const add = async () => {
    const name = newName.trim();
    if (!name) return;
    const added = await window.api.items.add(name);
    setItems((prev) => [...prev, added]);
    setNewName('');
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Items</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Name"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            #{i.id} — {i.name} — {i.createdAt}
          </li>
        ))}
      </ul>
    </div>
  );
}