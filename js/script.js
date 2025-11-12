document. querySelector ('.busca').addEventListener('submit', async (Event)=>{
    Event.preventDefault();
    let input = document.querySelector( '#searchInput').value;
    if (input !=='')
    {
         clearinfo();
         showWaring
         let url= `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(input)}&appid=ef60a79c9c3ca99f2edfad01fd9badb3&units=metric&lang=pt_br`

         let results = await fetch (url)
         let json = await results.json();

        if (json.cod === 200){
            showInfo({
                name: json.name,
                country: json.sys.country,
                temp: json.main.temp,
                tempIncon: json.weather[0]. icon,
                windSpeed: json.wind.speed,
                descrit : json.weather [0]. description,
            }
            );
        }
        else{
            clearInfo();
            showWaring('Não encontramos essa localização');
        }
    }else{
        clearInfo();
    }
}) 
function showInfo(json){
    showWaring('');
    document.querySelector('.resultado').display= 'block';
    document.querySelector('.titulo').innerHTML= `${json.name}, ${json.country}`
    document.querySelector('.temperatura').innerHTML = `${json.temp} <sup>ºC</sup>`;    document.querySelector
    document.querySelector('.ventoInfo').innerHTML = `${json.windSpeed} <span>km/h</span>`;
    document.querySelector('.tempInfo'). innerHTML= `${json.descri}`;
    document.querySelector('.informacoes img').setAttribute('src',`./img/${json.tempIncon}.gif`);
} 
function showWaring(msg)
{
    document.querySelector('.aviso').innerHTML = msg
}
function clearInfo() {
    showWaring('');
    document.querySelector('.resultado').style.display = 'none';
}
 async function Curitba (){
    let input = 'curitiba'
    if(input !=='')
    {
        clearInfo();
        showWaring('carregando...')

        let url= `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(input)}&appid=ef60a79c9c3ca99f2edfad01fd9badb3&units=metric&lang=pt_br`
        let results = await fetch(url);
        let json = await results.json();
        if(json.cod === 200){
            showInfo({
                name: json.name,
                country: json.sys.country,
                temp: json.main.temp,
                tempIncon: json.weather[0].icon,
                windSpeed: json.wind.speed,
                descri: json.weather[0].description,
            }
            );
        }
        else{
            clearInfo();
            showWaring('Não encontramos essa localização');
        }
    }else{
        clearInfo();
    }
 }

 curitiba();