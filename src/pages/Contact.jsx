import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import ContactCard from "../components/ContactCard";

export const Contact = () => {
  const { store, dispatch } = useGlobalReducer();

  // Cargar contactos cuando el componente se monta
  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const response = await fetch(
        `https://playground.4geeks.com/contact/agendas/${store.agenda_slug}/contacts`
      );
      
      if (response.ok) {
        const data = await response.json();
        dispatch({
          type: "SET_CONTACTS",
          payload: data.contacts
        });
      }
    } catch (error) {
      console.error("Error loading contacts:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Estás seguro de eliminar este contacto?")) return;

    try {
      const response = await fetch(
        `https://playground.4geeks.com/contact/agendas/${store.agenda_slug}/contacts/${id}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        dispatch({
          type: "DELETE_CONTACT",
          payload: id
        });
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-center">Lista de Contactos</h1>
        <Link to="/add-contact">
          <button className="btn btn-success">
            Añadir Contacto
          </button>
        </Link>
      </div>

      {store.contacts.length === 0 ? (
        <div className="alert alert-info">
          No tienes contactos. ¿Quieres añadir uno?
        </div>
      ) : (
        <div className="list-group">
          {store.contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};