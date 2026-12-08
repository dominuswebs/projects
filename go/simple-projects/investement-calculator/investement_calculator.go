package main

import (
	"fmt"
	"math"
)

func main() {

	const inflationRate = 6.5
	var investmentAmount float64
	var years float64
	expectedReturnRate := 5.5

	fmt.Print("Investment amount: ")
	// & is a pointer to that variable
	fmt.Scan(&investmentAmount)

	fmt.Print("Number of years: ")
	fmt.Scan(&years)

	fmt.Print("Expected return: ")
	fmt.Scan(&expectedReturnRate)

	futureValue := investmentAmount * math.Pow(1+expectedReturnRate/100, years)
	futureRealValue := futureValue / math.Pow(1+inflationRate/100, years)

	formattedFV := fmt.Sprintf("Future Value: %.1f\n", futureValue)
	formattedFRV := fmt.Sprintf("Future Value Adjusted: %.1f\n", futureRealValue)

	// fmt.Println("Future Value:", futureValue)
	// fmt.Println("Future Value Adjusted:", futureRealValue)
	// fmt.Printf("Future Value: %.1f\nFuture Value Adjusted: %.1f", futureValue, futureRealValue)
	fmt.Print(formattedFV, formattedFRV)

}
