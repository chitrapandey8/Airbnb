package services

import (
	db "AuthInGo/db/repositories"
	"fmt"
)

type UserService interface {
   CreateUser() error
}

type UserServiceImpl struct {   //this struct implememetn the above interface
    //how to make this service class depends on any repositry interface
      userRepository   db.UserRepository 
}
                    
              //this is the constructor , where we pass the object
func NewUserService(_userRepository db.UserRepository) UserService{  //this is the functon which makes it impement
  return &UserServiceImpl{
	 userRepository: _userRepository,
  }
}

func (u *UserServiceImpl) CreateUser() error {
	fmt.Println("Creating user in user service")
	u.userRepository.Create()
	return  nil;   //this is member fucntion
}




