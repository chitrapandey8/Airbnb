package app

import (
	"AuthInGo/config/env"
	"AuthInGo/controllers"
	db "AuthInGo/db/repositories"
	"AuthInGo/router"
	"AuthInGo/services"
	"fmt"
	"net/http"
	"time"
)

///we want somthing to hold the congigiration of server.
type Config struct {

	Addr string //PORT
}

type Application struct {
	Config Config
	Store db.Storage
}
//constrcutor for Config
func NewConfig() Config {
	
	port := config.GetString("PORT", ":8080")
	return Config{
		Addr : port,
	}
}

//Constructor for Application
func NewApplication(cfg Config) *Application {
	return &Application{
		Config : cfg,
		Store : *db.NewStorage(),
	}

}


//member fucntion for Application struct
//this run function is creating a server object
func (app *Application) Run() error{
	fmt.Println("heelo 2")
      ur := db.NewUserRepository()
      us := services.NewUserService(ur)
	  uc := controllers.NewUserController(us)
      uRouter := router.NewUserRouter(uc)

      server := &http.Server{ //this is server object using http.server
         Addr : app.Config.Addr,
		 Handler : router.SetupRouter(uRouter),
		 ReadTimeout : 10 * time.Second,
		 WriteTimeout: 10 * time.Second,

	  }

	  fmt.Println("Starting server on", app.Config.Addr)
	  return server.ListenAndServe() //server object has a function listen and serve
}