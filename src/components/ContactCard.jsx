import { Link } from "react-router-dom";

const ContactCard = ({ contact, onDelete }) => {
  return (
    <div className="list-group-item mb-3">
      <div className="row align-items-center">
        <div className="col-md-2 text-center">
          <img
            src={`https://randomuser.me/api/portraits/men/${contact.id}.jpg`}
            alt={contact.name}
            className="rounded-circle"
            style={{ width: "120px", height: "120px" }}
          />
        </div>
        
        <div className="col-md-8">
          <h5 className="mb-3">{contact.name}</h5>
          <p className="mb-2">
            <i className="fas fa-map-marker-alt me-2"></i>
            {contact.address}
          </p>
          <p className="mb-2">
            <i className="fas fa-phone me-2"></i>
            {contact.phone}
          </p>
          <p className="mb-0">
            <i className="fas fa-envelope me-2"></i>
            {contact.email}
          </p>
        </div>
        
        <div className="col-md-2 text-end">
          <Link to={`/edit-contact/${contact.id}`}>
            <button className="btn btn-warning me-2">
              <i className="fas fa-pencil-alt"></i>
            </button>
          </Link>
          
          <button 
            className="btn btn-danger"
            onClick={() => onDelete(contact.id)}
          >
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;