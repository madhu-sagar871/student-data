import { Link } from "react-router-dom";
import './CreateStudent.css';

export const CreateStudentForm = ({ id, name, place, phone, onChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit}>
      <label>ID:</label>
      <input type="text" name="id" value={id} onChange={onChange} />

      <label>Name:</label>
      <input type="text" name="name" value={name} onChange={onChange} />

      <label>Place:</label>
      <input type="text" name="place" value={place} onChange={onChange} />

      <label>Phone:</label>
      <input type="text" name="phone" value={phone} onChange={onChange} />

      <div className="buttons">
        <button type="submit" className="save">Save</button>
        <Link to = "/"> <button className='Back'>Back</button> </Link>
      </div>
    </form>
  );
};
