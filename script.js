async function buscarCidade() {
    const cidade = document.getElementById("cidade").value.trim();
    
    if (cidade === "") {
      alert("Por favor, insira o nome de uma cidade.");
      return;
    }
  
    const API_KEY = "8f929da29b4cc5f52d3cc8a9838953d9";
    const cidadeFormatada = encodeURIComponent(cidade);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidadeFormatada}&appid=${API_KEY}&units=metric&lang=pt_br`;
  
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Cidade não encontrada. Verifique o nome e tente novamente.");
      }
  
      const data = await response.json();
      mostrarResultado(data);
    } catch (error) {
      document.getElementById("resultado").innerHTML = `<p class="erro">${error.message}</p>`;
    }
  }
  
  function mostrarResultado(data) {
    const nome = data.name;
    const temperatura = data.main.temp;
    const descricao = data.weather[0].description;
    const umidade = data.main.humidity;
    const vento = data.wind.speed;
  
    document.getElementById("resultado").innerHTML = `
      <h2>${nome}</h2>
      <p><strong>Temperatura:</strong> ${temperatura.toFixed(1)} °C</p>
      <p><strong>Descrição:</strong> ${descricao}</p>
      <p><strong>Umidade:</strong> ${umidade}%</p>
      <p><strong>Vento:</strong> ${vento} m/s</p>
    `;
  }
  