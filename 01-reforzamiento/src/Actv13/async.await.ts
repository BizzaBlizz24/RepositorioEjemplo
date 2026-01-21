import type { GiphyRandomResponse } from '../data/giphy.response';

// 1. Clave de API
const API_KEY = 'gogBCCbWfbRvYtrZip7XnpVh51YIExST';

// 2. Función para mostrar la imagen en el DOM
const createImageInsideDOM = (url: string) => {
  const imgElement = document.createElement('img');
  imgElement.src = url;
  document.body.append(imgElement);
};

// 3. Función asíncrona para obtener la URL del GIF
const getRandomGifUrl = async (): Promise<string> => {
  
  // await pausa la ejecución hasta que fetch resuelva
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
  );
  
  // await pausa la ejecución hasta que response.json() resuelva
  const { data }: GiphyRandomResponse = await response.json();
  
  // Retorna la URL
  return data.images.original.url;
};

// 4. Orquestación: Llama a la función async y usa .then() 
//    para manejar el resultado (la URL) cuando esté listo.
getRandomGifUrl().then(createImageInsideDOM);