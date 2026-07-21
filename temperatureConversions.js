/*    CIS 2336 Fall 2025 Assignment 2

      Celsius <-> Farenheit Coverter
      Author: Min Thant Kyaw  
      Date:   07/21/2026

      Filename: temperatureConversions.js
 */

// Convert Fahrenheit → Celsius
function fahrenheitToCelsius(fTemp) {
    return (fTemp - 32) * 5/9;
}

// Convert Celsius → Fahrenheit
function celsiusToFahrenheit(cTemp) {
    return (cTemp * 9/5) + 32;
}

// Test the functions
console.log( fahrenheitToCelsius(32) );     // Expected: 0
console.log( fahrenheitToCelsius(212) );    // Expected: 100
console.log( celsiusToFahrenheit(0) );      // Expected: 32
console.log( celsiusToFahrenheit(100) );    // Expected: 212

