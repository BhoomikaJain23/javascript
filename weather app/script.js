const heading =document.querySelector(".heading");
const input = document.querySelector(".heading .topHeading input");
const btn = document.querySelector(".heading .topHeading button");
const weather=document.querySelector(".weather");
const weatherDetails=document.querySelector(".weatherDetails"); 
const loadIndicator=document.querySelector(".load");
const weatherImage=document.querySelector(".weather img");
const loader =document.querySelector(".loader");

btn.addEventListener('click',()=>{
    const APIKey='5508f467c4e286b0a9a4aa7bd3bd57bb'
    const location=input.value.trim();
    loader.style.display="block";
    weather.style.display="none";
    weatherDetails.style.display="none";

    if(location==='') return;

    weatherImage.src=''

    weather.style.scale=0;
    weatherDetails.style.scale=0;
    loader.style.display="block";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${APIKey}`)
       .then(response=>response.json())
       .then(data=> handleWeatherData(data))
       .catch(error=>{
        console.error('Error fetching weather data:',error);
        loader.style.display="none";
        showError404()
           })
           .finally(()=>console.log('done'));
});

weather.classList.add("fadeIn");
weatherDetails.classList.add("fadeIn");

function handleWeatherData(data){
    if(data.cod==='404'){
        console.log('404');
    }
        updateWeatherUI(data);
        loader.style.display="none";
    
}

function updateWeatherUI(data){
    const temperature=document.querySelector('.weather .temperature')
    const description=document.querySelector('.weather .description')
    const humidity=document.querySelector('.weatherDetails .humidity span')
    const wind=document.querySelector('.weatherDetails .wind span')

    switch(data.weather[0].main){
        case 'Clear':
            weatherImage.src='imagesclear.png'
           break;

        case 'Rain':
            weatherImage.src='images/rain.webp'
           break;
           
            case 'Smoke':
            weatherImage.src='images/smoke.webp'
           break;

            case 'Snow':
            weatherImage.src='images/snow.webp'
           break;

            case 'Stormy':
            weatherImage.src='images/stormy.png'
           break;

            case 'Cloud':
            weatherImage.src='images/cloud.webp'
           break;

            case 'Haze':
            weatherImage.src='images/mist.png'
           break;

           default:
            weatherImage.src='images/404.png'
           
           
    }

    console.log(data.weather[0].main);
    console.log(data.main.temp);
    console.log(data.weather[0].description);
    console.log(data.main.humidity);

    temperature.innerHTML=`${parseInt(data.main.temp)}<span>°C</span>`;
    description.innerHTML=`${data.weather[0].description}`;
    humidity.innerHTML=`${data.main.humidity}%`;
    wind.innerHTML=`${parseInt(data.wind.speed)}Km/h`;

    weather.style.display='';
    weatherDetails.style.display='';
    weather.classList.add('fadeIn');
    weatherDetails.classList.add('fadeIn');
    heading.style.height='500px';

    
    
    
    
}

