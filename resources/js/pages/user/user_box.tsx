import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import App_Admin from '@/components/App_Admin';

interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export default function Index() {
  const { users } = usePage().props as { users: User[] };
  

  return (
    <App_Admin title="User Admin">
      <div className="container mt-5">
        <Link className="btn btn-primary" href={route('dashboard')}>Back</Link>

        <h2 className="mb-4">All Auth Users</h2>
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center">No users found.</td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </App_Admin>
  );
}
