function validarSenhaFinanceira(senha) {
  const minLength = 8;
  const temMaiuscula = /[A-Z]/.test(senha);
  const temMinuscula = /[a-z]/.test(senha);
  const temNumero = /\d/.test(senha);
  const temEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(senha);

  if (senha.length < minLength) {
    return { valido: false, motivo: `Senha deve ter pelo menos ${minLength} caracteres.` };
  }
  if (!temMaiuscula) {
    return { valido: false, motivo: 'Senha deve conter pelo menos uma letra maiúscula.' };
  }
  if (!temMinuscula) {
    return { valido: false, motivo: 'Senha deve conter pelo menos uma letra minúscula.' };
  }
  if (!temNumero) {
    return { valido: false, motivo: 'Senha deve conter pelo menos um número.' };
  }
  if (!temEspecial) {
    return { valido: false, motivo: 'Senha deve conter pelo menos um caractere especial.' };
  }

  return { valido: true, motivo: 'Senha válida.' };
}

// Exemplo de uso:
const resultado = validarSenhaFinanceira('Exemplo123');
console.log(resultado);
