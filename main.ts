const port = 8000;

const handler = (request: Request): Response => {
  const body = `Hola desde Deno! 
  User-Agent: ${request.headers.get("user-agent") || "Unknown"}`;

  return new Response(body, { status: 200 });
};

console.log(`Servidor escuchando en http://localhost:${port}`);
Deno.serve({ port }, handler);
