import React, { useState, useEffect } from 'react';
import './index.scss';
import { Table, Forms } from '../../components';
import { getUserProfiles, getDepartments } from '../../api';

const USERS_HEADERS = [
  {
    key: 'name',
    label: 'Name',
  },
  {
    key: 'email',
    label: 'Email',
  },
  {
    key: 'age',
    label: 'Age',
  },
  {
    key: 'hobbies',
    label: 'Hobbies',
  },
];

const DEPARTMENTS_HEADERS = [
  {
    key: 'departmentName',
    label: 'Department Name',
  },
  {
    key: 'userCount',
    label: 'User Count',
  },
];

interface TableData {
  headers: any[];
  data: any[];
}

const LandingPage = () => {
  const [selectedTab, setSelectedTab] = useState<'users' | 'departments'>(
    'users',
  );
  const [tableData, setTableData] = useState<TableData>({
    headers: [],
    data: [],
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  useEffect(() => {
    handleTabChange();
  }, [selectedTab]);

  const handleTabChange = async () => {
    switch (selectedTab) {
      case 'users':
        const users = await getUserProfiles();
        setTableData({ ...tableData, headers: USERS_HEADERS, data: users });
        break;
      case 'departments':
        const departments = await getDepartments();
        setTableData({
          ...tableData,
          headers: DEPARTMENTS_HEADERS,
          data: departments,
        });
        break;
    }
  };

  const handleCreate = async () => {
    setIsFormOpen(true);
  };

  return (
    <div className="landing-page">
      {isFormOpen && (
        <Forms type={selectedTab} onClose={() => setIsFormOpen(false)} />
      )}
      <div className="tab-selector">
        <button className="tab-button" onClick={() => setSelectedTab('users')}>
          Users
        </button>
        <button
          className="tab-button"
          onClick={() => setSelectedTab('departments')}
        >
          Departments
        </button>
      </div>
      <div className="button-container">
        <button onClick={handleTabChange}>Refresh</button>
        <button onClick={handleCreate}>Create</button>
      </div>
      <Table data={tableData.data} headers={tableData.headers} />
    </div>
  );
};

export default LandingPage;
