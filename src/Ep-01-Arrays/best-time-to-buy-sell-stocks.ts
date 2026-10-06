// T: O(n^2)
// S: O(1)

// function maxProfit(prices: number[]): number {
//   let maximumProfit = 0;

//   // first loop
//   for (let i = 0; i < prices.length; i++) {
//     // buy price
//     const buyPrice = prices[i];

//     // 2nd for loop
//     for (let j = i + 1; j < prices.length; j++) {
//       //sell price
//       const sellPrice = prices[j];

//       // calculate profit
//       const profit = sellPrice - buyPrice;

//       if (profit > maximumProfit) maximumProfit = profit;
//     }
//   }

//   return maximumProfit;
// }

// // main
// const stockPrice = [7, 1, 5, 3, 6, 4];

// const maximumProfitAfterSelling = maxProfit(stockPrice);
// console.log('🚀 ~ maximumProfitAfterSelling:', maximumProfitAfterSelling);

// approach 2

// T: O(n)
// S: O(1)

function maxProfit(prices: number[]): number {
  let maximumProfit = 0;
  let minPrice = prices[0];

  // first loop
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    }

    // calculate profit
    const profit = prices[i] - minPrice;

    if (profit > maximumProfit) maximumProfit = profit;
  }

  return maximumProfit;
}

// main
const stockPrice = [7, 1, 5, 3, 6, 4];

const maximumProfitAfterSelling = maxProfit(stockPrice);
console.log('🚀 ~ maximumProfitAfterSelling:', maximumProfitAfterSelling);
