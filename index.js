
   const getweather= () =>{

   const getweather= document.getElementById('city').value;
  
   axios.get(`https://api.weatherapi.com/v1/current.json?key=28d4b1d02e234284b3b75126261804&q=$(city)&aqi=yes`)
  .then(function (response) {
    // handle success
    console.log(response);

    document.getElementById("mm").innerHTML = ` today temprature is ${response.data.current.temp_c}`
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })


  



   } 