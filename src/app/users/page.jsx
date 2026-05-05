import { use } from 'react';

const UsersPage = async () => {
  const res = await fetch('http://localhost:8000/users');
  const users = await res.json();

  return (
    <div>
      <h2>Users: {users.length}</h2>
      <div className='grid grid-cols-3 gap-4'>
        {users.map(user => (
          <div className='border-2 p-4' key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
