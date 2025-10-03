import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function UserList() {
  const users = useSelector(state => state.users.list);
  const status = useSelector(state => state.users.status);

  if (status === 'loading') return <p>Loading users...</p>;
  if (status === 'failed') return <p>Error loading users.</p>;

  return (
    <div>
      <h2>Users</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              <Link to={`/user/${user.id}`}>
                {user.name} - {user.email}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;
