const validarAcceso = () => {
  const usuario = "jhonDoo";
  const contraseña = "contraseña123";
  let acceso = 3;

  while (acceso > 0) {
    const usuarioIngresado = prompt("nombre de usuario");
    const contraseñaIngresada = prompt("escribe la contraseña");

    if (usuarioIngresado === usuario && contraseñaIngresada === contraseña) {
      console.log("¡Bienvenido al sistema!");
      break;
    } else {
      acceso--;

      if (acceso > 0) {
        if (acceso === 1) {
          console.log(`invalido, te queda ${acceso} intento`);
        } else {
          console.log(`invalido, te quedan ${acceso} intentos`);
        }
      } else {
        console.log("Usuario bloqueado. Ha superado el número de intentos.");
      }
    }
  }
};

validarAcceso();
