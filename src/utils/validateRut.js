export const validateRut = (rut) => {
  if (!/^[0-9]+[-|‐][0-9kK]{1}$/.test(rut)) return false;
  
  const [cuerpo, digv] = rut.split('-');
  let dv = digv.toLowerCase();

  let suma = 0;
  let multiplo = 2;

  for (let i = 1; i <= cuerpo.length; i++) {
    suma = suma + multiplo * cuerpo.charAt(cuerpo.length - i);
    if (multiplo < 7) multiplo = multiplo + 1;
    else multiplo = 2;
  }

  const dvEsperado = 11 - (suma % 11);
  let dvCalc = dvEsperado === 11 ? '0' : dvEsperado === 10 ? 'k' : dvEsperado.toString();

  return dvCalc === dv;
};