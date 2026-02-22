<script>
async function generarClave() {
  return await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
}

async function encriptar(texto, clave) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(texto);

  const cifrado = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv },
    clave,
    encoded
  );

  return {
    iv: Array.from(iv),
    data: Array.from(new Uint8Array(cifrado))
  };
}

async function desencriptar(datos, clave) {
  const iv = new Uint8Array(datos.iv);
  const data = new Uint8Array(datos.data);

  const descifrado = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: iv },
    clave,
    data
  );

  return new TextDecoder().decode(descifrado);
}

// Ejemplo
(async () => {
  const clave = await generarClave();
  const cifrado = await encriptar("Hola mundo seguro", clave);
  const texto = await desencriptar(cifrado, clave);
  console.log(texto);
})();
</script>