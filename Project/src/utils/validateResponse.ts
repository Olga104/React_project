export async function validateResponse(response: Response): Promise<Response> {
  if (!response.ok) {
    const url = response.url.toLowerCase();

    if (response.status === 400) {
      if (url.includes('/auth/login')) {
        throw new Error('Неверный email или пароль');
      } else {
        throw new Error('Неверно введены данные');
      }
    }

    if (response.status === 409) {
      if (url.includes('/user')) {
        throw new Error('Пользователь с таким email уже существует');
      } else {
        throw new Error('Конфликт данных');
      }
    }
    throw new Error(await response.text())

  }
  return response;
};

