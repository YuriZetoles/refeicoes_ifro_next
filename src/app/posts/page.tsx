"use client";
import { Button } from "@/components/ui/button";
import { Table, TableBody } from "@/components/ui/table";
import { useState } from "react";
import { TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PacmanLoader } from "react-spinners";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default function PostsPage() {

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchPosts() {
    setLoading(true);

    //Simulando 5 segundos de delay
    await new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data: Post[] = await response.json();

      setPosts(data);

      console.log(data);
    }
    catch (err) {
      console.log(err);
    }
    setLoading(false);
  }


  return (
    <div>
      <h1>Lista de Posts</h1>
      <Button onClick={() => fetchPosts()}>
        Carregar Posts
      </Button>

      <div className="m-4">Quantidade de posts: {posts.length} </div>

      {posts.length > 0 ?
      (<div className="m-4 bg-green-500">Primeiro Post: {posts[0].title} </div>
      ) : (
        <div className="m-4 bg-red-500">Nenhum post carregado</div>
      )}

      {posts.length > 0 && (
        <div className="m-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead>Título</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell>{post.id}</TableCell>
                  <TableCell>{post.userId}</TableCell>
                  <TableCell>{post.title}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>)}

      <PacmanLoader loading={loading} size={150} aria-label="Carregando..." color="#36d7b7" />

    </div>
  );
}