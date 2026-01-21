const myPromise = new Promise <number> ((resolve, reject) =>{
    setTimeout(() =>{
        //Yo quiero dinero
        resolve(100)   
        reject(`My friend was lost`)     
    }, 2000) //2 segundos
})

myPromise
.then((myMoney) => {
    console.log(`I have my money ${myMoney}`)
})
.catch((reason) =>{
    console.warn(reason)
})
.finally (()=>{
    console.log(`Continue with my life`)
})