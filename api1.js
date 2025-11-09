
    // API key
    const apiKey = '4ab5fff5e4edb73d902f21039d755ea1';

    // Body styling
    const body = document.getElementById("body");
    body.style.backgroundImage = "url('bmw.jpeg')";
    body.style.backgroundSize = "cover";
    body.style.backgroundRepeat = "no-repeat";
    body.style.backgroundPosition = "center";
    body.style.display = "flex";
    body.style.flexDirection = "column";
    body.style.justifyContent = "center";

    // Search box div
    const div1 = document.createElement("div");
    div1.style.textAlign = "center";
    div1.style.padding = "40px";
    div1.style.margin = "40px auto";
    div1.style.width = "400px";
    div1.style.background = "linear-gradient(to right, #46b8f9ff, #97a6fcff, #8b64ffff)";
    div1.style.color = "black";
    div1.style.borderRadius = "25px";
    body.appendChild(div1);

    // Info box div
    const div2 = document.createElement("div");
    div2.style.textAlign = "center";
    div2.style.fontFamily = "timesnewroman";
    div2.style.padding = "40px";
    div2.style.margin = "40px auto";
    div2.style.width = "400px";
    div2.style.height = "auto";
    div2.style.background = "transparent";
    div2.style.color = "white";
    div2.style.borderRadius = "25px";
    div2.style.display = "flex";
    div2.style.flexDirection = "column";
    div2.style.gap = "10px";
    body.appendChild(div2);

    // Input box
    const input = document.createElement('input');
    input.type = "text";
    input.placeholder = "Enter Location";
    input.style.fontSize = "16px";
    input.style.padding = "10px";
    input.style.width = "200px";
    input.style.borderRadius = "5px";
    input.style.marginRight = "10px";
    div1.appendChild(input);

    // Search button
    const button = document.createElement('button');
    button.innerText = "Search";
    button.style.padding = "10px 15px";
    button.style.borderRadius = "5px";
    button.style.cursor = "pointer";
    div1.appendChild(button);

    // Button click event
    button.addEventListener("click", function() {
      if (input.value.trim() === "") return alert("Please Enter Location");

      const city_name = input.value;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${apiKey}`;
      

      fetch(url)
        .then(response => response.json())
        .then(data => {
          if (data.cod === 200) {

            //  background image 
      const wea = data.weather[0].main.toLowerCase();
switch (wea) {
  case 'clear': body.style.backgroundImage = "url('sunny.jpg')"; break;
  case 'rain': body.style.backgroundImage = "url('rainy.jpg')"; break;
  case 'clouds': body.style.backgroundImage = "url('cloud.jpeg')"; break;
  case 'snow': body.style.backgroundImage = "url('snow.jpg')"; break;
  default: body.style.backgroundImage = "url('bmw.jpeg')";
}

            // 🧊 Display weather info
            div2.innerHTML = `<h1>${data.name}</h1>`;

            const kelvin = data.main.temp;
            const celsius = (kelvin - 273.15).toFixed(1);
            const fahrenheit = ((kelvin - 273.15) * 9/5 + 32).toFixed(1);

            const tempDiv = document.createElement("div");
            tempDiv.innerHTML = ` Temp: ${celsius}°C / ${fahrenheit}°F`;
            tempDiv.style.fontSize = "20px";
            div2.appendChild(tempDiv);

            const humidityDiv = document.createElement("div");
            humidityDiv.innerHTML = ` Humidity: ${data.main.humidity}%`;
            humidityDiv.style.fontSize = "20px";
            div2.appendChild(humidityDiv);

            const windDiv = document.createElement("div");
            windDiv.innerHTML = ` Wind Speed: ${data.wind.speed} m/s`;
            windDiv.style.fontSize = "20px";
            div2.appendChild(windDiv);

            const weatherDiv = document.createElement("div");
            weatherDiv.innerHTML = ` Weather: ${data.weather[0].main}`;
            weatherDiv.style.fontSize = "20px";
            div2.appendChild(weatherDiv);

            
            const timeDiv = document.createElement("div");
            timeDiv.innerHTML = ` Local Time: ${new Date().toLocaleString()}`;
            timeDiv.style.fontSize = "18px";
            div2.appendChild(timeDiv);

            const iconCode = data.weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            const iconImg = document.createElement("img");
            iconImg.src = iconUrl;
            iconImg.alt = data.weather[0].description;
            iconImg.style.width = "100px";
            iconImg.style.margin = "10px auto";
            div2.appendChild(iconImg);
          } else {
            div2.innerHTML = `<h2>City not found. Please try again.</h2>`;
          }
        })
        .catch(() => {
          div2.innerHTML = `<h2>Error fetching data. Please try again later.</h2>`;
        });
    });
