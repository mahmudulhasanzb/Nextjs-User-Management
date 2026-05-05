import React, { use } from 'react'

const UsersList = ({ usersPromise }) => {
  const users = use(usersPromise)
  return (
    <div>
      <h2>Users inside usersList component: {users.length}</h2>
      <div className="grid grid-cols-3 gap-4">
        {users.map(user => (
          <div className="border-2 p-4" key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UsersList