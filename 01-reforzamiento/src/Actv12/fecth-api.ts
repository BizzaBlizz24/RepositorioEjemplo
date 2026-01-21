// En src/actividades/actividad12/fetch-api.ts

const API_KEY = 'gogBCCbWfbRvYtrZip7XnpVh51YIExST';  // ¡CAMBIA ESTA CLAVE POR LA TUYA!

const myRequest = fetch( 
  `https://api.giphy.com/v1/gifs/random?api_key=gogBCCbWfbRvYtrZip7XnpVh51YIExST&tag=&rating=g${API_KEY}` 
); 



// Modifica el segundo .then() de la Fase 2:

myRequest
  .then((response) => response.json()) 
  .then((data) => { 
    const imageUrl = data.data.images.original.url; 
    console.log(imageUrl); 

    const imgElement = document.createElement('img'); 
    imgElement.src = imageUrl; 
    document.body.append(imgElement); 
  }) 
  .catch((err) => { 
    console.error(err); 
  }); 