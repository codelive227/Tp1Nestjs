import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    private users = [
        {
        "id": 1,
        "name": "Ibrahim Mohamed",
        "email": "ibrahim@dev.com",
        "role": "INTERN",
        },

          {
        "id": 2,
        "name": "Ali Issa", 
        "email": "ali@dev.com",
        "role": "INTERN",
        },

          {
        "id": 3,
        "name": "Souley Alhassane",
        "email": "souley@dev.com",
        "role": "ENGINEER",
        },

          {
        "id": 4,
        "name": "Barka Harouna",
        "email": "barka@dev.com",
        "role": "ENGINEER",
        },

         {
        "id": 5,
        "name": "Nadia Boubé",
        "email": "nadia@dev.com",
        "role": "ADMIN",
        },
    ]

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN')
    {
        if (role){
            const rolesArray = this.users.filter(users => users.role === role)

            if(!rolesArray.length) throw new NotFoundException('User Role Not Fount')

                return rolesArray
        }
        return this.users
    }

    findOne(id: number){
        const user = this.users.find(user => user.id === id)

        if(!user) throw new NotFoundException('User Not Found')

        return user
    }

    create(createUserDto: CreateUserDto ){
        const usersByHighesId = [...this.users].sort((a,b)=> b.id - a.id)
        const newUser = {
            id: usersByHighesId[0].id +1,     ...createUserDto    
        }
        this.users.push(newUser)
        return newUser
    }

    update(id: number, updateUserDto: UpdateUserDto){
        this.users = this.users.map(user => {
            if (user.id === id){
                return { ...user, ...updateUserDto }
            }
            return user
        })

        return this.findOne(id)
    }

    delete(id: number){
        const removedUser = this.findOne(id)

        this.users = this.users.filter(user => user.id !== id)

        return removedUser
    }
}
