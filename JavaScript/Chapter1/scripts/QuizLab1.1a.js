      // Three ways to add this onload event handler
      // 1. Add onload attribute to the <body> tag
      //       <body onload="LoadFunc();">
      // 2. Use window.onload in the JavaScript file
      //       window.onload = Load Func;
      // 3. Use addEventListener in the JavaScript file
      //       window.addEventListener('load', LoadFunc);
      // The first method is used in this example, but you can use any of the three methods.

function LoadFunc() {
      // Morning sales
      let morningSales = 150;

      //Afternoon sales
      let afternoonSales = 200;

      //Calculate total daily sales
      let totalSales = morningSales + afternoonSales;

      //Display the results
      console.log("PageTurner Daily Sales Report:");
      console.log("Morning Sales: $" + morningSales);
      console.log("Afternoon sales: $" + afternoonSales);
      console.log("Total daily sales: $" + totalSales);
}