import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { id } = useParams(); // Para saber si estamos editando
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

  // Si tenemos ID estamos editando - cargando
  useEffect(() => {
    if (id) {
      const contact = store.contacts.find(c => c.id === parseInt(id));
      if (contact) {
        setFormData({
          name: contact.name,
          phone: contact.phone,
          email: contact.email,
          address: contact.address
        });
      }
    }
  }, [id, store.contacts]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log("=== INTENTANDO GUARDAR CONTACTO ===");
    console.log("FormData:", formData);
    console.log("agenda_slug:", store.agenda_slug);
    console.log("ID (si existe):", id);

    try {
      if (id) {
        // Actualizar contacto ya creado
        const url = `https://playground.4geeks.com/contact/agendas/${store.agenda_slug}/contacts/${id}`;
        console.log("URL PUT:", url);
        
        const response = await fetch(url, {
            method: "PUT",
            body: JSON.stringify(formData),
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

        console.log("Response status:", response.status);
        console.log("Response ok:", response.ok);

        if (response.ok) {
          const data = await response.json();
          console.log("Data recibida:", data);
          dispatch({
            type: "UPDATE_CONTACT",
            payload: data
          });
          navigate("/");
        } else {
          console.error("Error en la respuesta:", response.status);
        }
      } else {
        // Crear nuevo contacto
        const url = `https://playground.4geeks.com/contact/agendas/${store.agenda_slug}/contacts`;
        console.log("URL POST:", url);
        
        const response = await fetch(url, {
            method: "POST",
            body: JSON.stringify(formData),
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

        console.log("Response status:", response.status);
        console.log("Response ok:", response.ok);

        if (response.ok) {
          const data = await response.json();
          console.log("Data recibida:", data);
          dispatch({
            type: "ADD_CONTACT",
            payload: data
          });
          navigate("/");
        } else {
          console.error("Error en la respuesta:", response.status);
        }
      }
    } catch (error) {
      console.error("Error al guardar contacto:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h1>{id ? "Editar Contacto" : "Añadir Nuevo Contacto"}</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre Completo</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nombre completo"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="email@ejemplo.com"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="tel"
            className="form-control"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="123456789"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Calle, número, ciudad"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {id ? "Actualizar" : "Guardar"}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/")}
        >
          Volver
        </button>
      </form>
    </div>
  );
};