const crypto = require('crypto');

// Generar clave de 256 bits
function generarClave() {
    return crypto.randomBytes(32); // 32 bytes = 256 bits
}

// Encriptar
function encriptar(texto, clave) {
    const iv = crypto.randomBytes(12); // recomendado para GCM
    const cipher = crypto.createCipheriv('aes-256-gcm', clave, iv);

    let encrypted = cipher.update(texto, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const tag = cipher.getAuthTag();

    return {
        iv: iv.toString('hex'),
        contenido: encrypted,
        tag: tag.toString('hex')
    };
}

// Desencriptar
function desencriptar(datos, clave) {
    const decipher = crypto.createDecipheriv(
        'aes-256-gcm',
        clave,
        Buffer.from(datos.iv, 'hex')
    );

    decipher.setAuthTag(Buffer.from(datos.tag, 'hex'));

    let decrypted = decipher.update(datos.contenido, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
}

// 🔹 Ejemplo de uso
const clave = generarClave();
const mensaje = "Mensaje secreto ultra seguro";

const cifrado = encriptar(mensaje, clave);
console.log("Encriptado:", cifrado);

const descifrado = desencriptar(cifrado, clave);
console.log("Desencriptado:", descifrado);