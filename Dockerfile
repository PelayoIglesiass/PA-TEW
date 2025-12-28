FROM denoland/deno:alpine

# Directorio de trabajo
WORKDIR /app

COPY . .

# Cacheado de dependencias
RUN deno cache main.ts

# Se expone el puerto definido en main.ts
EXPOSE 8000

# Se ejecuta el servidor con los permisos necesarios
CMD ["run", "--allow-net", "main.ts"]