import React from 'react';
import './index.scss';
import { createUser, createDepartment } from '../../api';

interface FormsProps {
  type: 'users' | 'departments';
  onClose: () => void;
}

const Forms = ({ type, onClose }: FormsProps) => {
  const _populateForm = () => {
    switch (type) {
      case 'users':
        return (
          <form>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" placeholder="Name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Email" />
            </div>
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input type="number" id="age" placeholder="Age" />
            </div>
            <div className="form-group">
              <label htmlFor="hobbies">Hobbies</label>
              <input type="text" id="hobbies" placeholder="Hobbies" />
            </div>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select id="department">
                <option value="">Select Department</option>
                <option value="1">Department 1</option>
                <option value="2">Department 2</option>
                <option value="3">Department 3</option>
              </select>
            </div>
          </form>
        );
      case 'departments':
        return (
          <form>
            <input type="text" placeholder="Department Name" />
          </form>
        );
    }
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  return (
    <div className="form-container">
      {_populateForm()}
      <div className="button-container">
        <button onClick={onClose}>Cancel</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
};

export default Forms;
