package db

import (
	
	"fmt"
)

type UserRepository interface {
	Create() error
}

type UserRepositoryImpl struct {
//    db  *sql.DB              //db instance given by go db package for db queriess
}

func NewUserRepository() UserRepository {
	return &UserRepositoryImpl{
		
	}
}

//memeber fucntion of user repository
func (u *UserRepositoryImpl) Create() error {
	fmt.Println("Creating user in UserRepository")
	return  nil
}