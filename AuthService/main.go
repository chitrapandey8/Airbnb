package main

import (
	"AuthInGo/app"
	"AuthInGo/config/env"
	"fmt"
)

func main()  {
	fmt.Println("hello1")
	config.Load()
	cfg := app.NewConfig()	
	app := app.NewApplication(cfg)

	app.Run()
} 