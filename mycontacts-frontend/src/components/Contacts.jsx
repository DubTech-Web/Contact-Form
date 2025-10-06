import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchContacts = async () => {
      const res = await fetch("http://localhost:50001/api/contacts", {
        headers: { Authorization: `Bearer ${token}` },
        method: "GET",
      });
      if (res.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        const data = await res.json();
        setContacts(data);
      }
    };

    fetchContacts();
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      const res = await fetch(
        `http://localhost:50001/api/contacts/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name, email, phone }),
        }
      );
      const updated = await res.json();
      setContacts(contacts.map((c) => (c._id === editingId ? updated : c)));
      setEditingId(null);
    } else {
      const res = await fetch("http://localhost:50001/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email, phone }),
      });
      const data = await res.json();
      setContacts([...contacts, data]);
    }

    setName("");
    setEmail("");
    setPhone("");
  };

  const deleteContact = async (id) => {
    await fetch(`http://localhost:50001/api/contacts/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setContacts(contacts.filter((c) => c._id !== id));
  };

  const startEdit = (contact) => {
    setEditingId(contact._id);
    setName(contact.name);
    setEmail(contact.email);
    setPhone(contact.phone);
  };

  return (
    <div className="contacts-container">
      <div className="contacts-card">
        <h2>My Contacts</h2>

        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button type="submit">
            {editingId ? "Update Contact" : "Add Contact"}
          </button>
          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setEditingId(null);
                setName("");
                setEmail("");
                setPhone("");
              }}
            >
              Cancel
            </button>
          )}
        </form>

        <ul className="contact-list">
          {contacts.map((c) => (
            <li key={c._id} className="contact-item">
              <div>
                <strong>{c.name}</strong>
                <p>{c.email}</p>
                <p>{c.phone}</p>
              </div>
              <div className="contact-actions">
                <button onClick={() => startEdit(c)}>✏️ Edit</button>
                <button
                  className="delete-btn"
                  onClick={() => deleteContact(c._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
