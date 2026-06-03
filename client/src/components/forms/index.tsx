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
          <form id="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input name="name" type="text" placeholder="Name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input name="email" type="email" id="email" placeholder="Email" />
            </div>
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input name="age" type="number" id="age" placeholder="Age" />
            </div>
            <div className="form-group">
              <label htmlFor="hobbies">Hobbies</label>
              <input
                name="hobbies"
                type="text"
                id="hobbies"
                placeholder="Hobbies(comma separated)"
              />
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
          <form id="form" onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="Department Name" />
          </form>
        );
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: any = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    let res;
    switch (type) {
      case 'users':
        data.hobbies = String(data.hobbies)
          .split(',')
          .map((hobby) => hobby.trim());
        res = await createUser(data);
        break;
      case 'departments':
        res = await createDepartment(data);
        break;
    }

    console.log(res);
    onClose();
  };

  return (
    <div className="form-container">
      {_populateForm()}
      <div className="button-container">
        <button onClick={onClose}>Cancel</button>
        <button type="submit" form="form">
          Submit
        </button>
      </div>
    </div>
  );
};

export default Forms;
