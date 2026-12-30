package main

import (
	"errors"
	"fmt"
	"os"
	"strconv"
)

func writeBalance(balance float64) {
	balanceText := fmt.Sprint(balance)
	os.WriteFile("balance.txt", []byte(balanceText), 0644)
}

func readBalance() (float64, error) {
	// _ is assigned the errror value but not used. this stops the compiler from throwing a "variable not used" error
	// data, _ := os.ReadFile("balance.txt")
	data, err := os.ReadFile("balance.txt")

	if err != nil {
		return 1000, errors.New("Failed to read file")
	}

	// convert []byte to string
	balanceText := string(data)
	// convert a string to float64
	balance, err := strconv.ParseFloat(balanceText, 64)

	if err != nil {
		return 1000, errors.New("Failed to parse balance")
	}

	return balance, nil
}

func main() {

	var accountBalance, err = readBalance()

	if err != nil {
		fmt.Println("ERROR")
		fmt.Println(err)
		fmt.Println("---------------------")
		// stop execution
		// return
		panic("Can't continue, sorry.")
	}

	fmt.Println("Welcome to Go Bank!")

	for {

		fmt.Println("What do you want to do?")
		fmt.Println("1. Check Balance")
		fmt.Println("2. Deposit money")
		fmt.Println("3. Withdraw money")
		fmt.Println("4. Exit")

		var choice int
		fmt.Print("Your choice: ")
		fmt.Scan(&choice)

		switch choice {
		case 1:
			fmt.Println("Your balance is", accountBalance)
		case 2:
			fmt.Print("Your deposit: ")
			var depositAmount float64
			fmt.Scan(&depositAmount)

			if depositAmount <= 0 {
				fmt.Println("Invalid amount. Must be greater than 0.")
				// a return here kick us out of main() stopping all execution, if we want to try again we use continue
				// return
				continue
			} else {
				accountBalance += depositAmount
				fmt.Println("Balance updated! New amount: ", accountBalance)
				writeBalance(accountBalance)
			}
		case 3:
			fmt.Print("Withdrawal amount: ")
			var withdrawalAmount float64
			fmt.Scan(&withdrawalAmount)

			if withdrawalAmount <= 0 {
				fmt.Println("Invalid amount. Must be greater than 0.")
				//return
				continue
			}

			if withdrawalAmount > accountBalance {
				fmt.Println("Not enough funds. Please select a different amount.")
				//return
				continue
			}

			accountBalance -= withdrawalAmount
			fmt.Println("Balance updated! New amount: ", accountBalance)
			writeBalance(accountBalance)

		default:
			fmt.Println("Goodbye!")
			fmt.Println("Thanks for choosing our bank")
			// we use return to get us out of main() stopping all execution
			return
		}
	}
}
