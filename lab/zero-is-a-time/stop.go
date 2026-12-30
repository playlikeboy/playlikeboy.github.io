package main

import "fmt"

// Seconds after midnight.
// A stop with no time is stored as 0.
type Stop struct{ Scheduled int }

func predict(s Stop, delay int) int {
	return s.Scheduled + delay
}

func main() {
	untimed := Stop{}
	at := predict(untimed, 180)
	fmt.Printf("bus at %02d:%02d\n", at/3600, at/60%60)
}
