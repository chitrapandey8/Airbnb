package router

import (
	"AuthInGo/controllers"
	"fmt"

	"github.com/go-chi/chi/v5"
)

type Router interface {
	Register(r chi.Router)
}

func SetupRouter(UserRouter Router) *chi.Mux {
	chiRouter :=  chi.NewRouter()

	chiRouter.Get("/ping",controllers.PingHandler)

	fmt.Println("hjello 3")
	UserRouter.Register(chiRouter)


	return chiRouter
}