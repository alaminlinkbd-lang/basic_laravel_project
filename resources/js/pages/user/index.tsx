import React from 'react';
import { Link, router } from '@inertiajs/react';

interface Post {
  id: number;
  title: string;
  body: string;
}

interface Props {
  posts: Post[];
}

const Index = ({ posts }: Props) => {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure?')) {
      router.delete(`/posts/${id}`);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Posts</h1>
      <Link href="/posts/create" className="text-blue-600 mb-4 inline-block">Create New Post</Link>
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="border p-4 mb-2 rounded">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p>{post.body}</p>
            <Link href={`/posts/${post.id}/edit`} className="text-yellow-600 mr-2">Edit</Link>
            <button onClick={() => handleDelete(post.id)} className="text-red-600">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Index;