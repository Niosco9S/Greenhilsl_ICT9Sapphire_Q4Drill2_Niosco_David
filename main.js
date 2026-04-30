function calculateHeatIndex() {

    var temperature = document.getElementById("temp").value;
    var humidity = document.getElementById("humidity").value;

    temperature = Number(temperature);
    humidity = Number(humidity);

    var heatIndex = temperature + (0.33 * humidity) - 4;
        var message = "";
        
    if (heatIndex < 27) {
        message = "Normal";
    } else if (heatIndex < 32) {
        message = "Caution";
    } else if (heatIndex < 41) {
        message = "Extreme Caution";
    } else if (heatIndex < 54) {
        message = "Danger";
    } else {
        message = "SUPER HOTTTTT";
    }

    document.getElementById("result").innerHTML =
        "Heat Index: " + heatIndex + " " + message;
}