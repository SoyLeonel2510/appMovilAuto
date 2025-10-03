export interface IProfile {
    user: IUser
  }
  
  export interface IUser {
    id: number
    email: string
    person: IPerson
    //nombre: string
    //persons_id: number
  }
  
  export interface IPerson {
    id: number
    name: string
    lastname: string
    ci: string
    address: string
    phone: string
    photo?: string
  }
  