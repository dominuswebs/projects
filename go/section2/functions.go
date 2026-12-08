package main

import "fmt"

func main() {

	var n int

	fmt.Scan(&n)

	n1, n2 := calculate(n)

	res := fmt.Sprintf("Results are :%v %v", n1, n2)

	fmt.Println(res)
}

func calculate(n int) (a int, b int) {
	a = n + 1
	b = n * 3
	return a, b
}
