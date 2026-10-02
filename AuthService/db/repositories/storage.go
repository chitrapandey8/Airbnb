package db


type Storage struct { ///containing object of every repository
	UserRepository UserRepository //this is facilitates dependency injection for repository
}

func NewStorage() *Storage {
	return &Storage{
		UserRepository: &UserRepositoryImpl{}, //servive layer wount be creating object of repository , this is going to return the object that service layer is going to directly just start
	}
} 