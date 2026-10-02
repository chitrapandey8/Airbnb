package router

import (
	"AuthInGo/controllers"
	"fmt"

	"github.com/go-chi/chi/v5"
)

type UserRouter struct{ //user controller
	userController *controllers.UserController
}


//constructor
func NewUserRouter(_userController *controllers.UserController) Router{
    return  &UserRouter{
		userController : _userController,
	}
}

//member fun of Router interface 
func (ur *UserRouter) Register(r chi.Router){
	fmt.Println("hello 4")
  r.Post("/signup", ur.userController.RegisterUser)
}