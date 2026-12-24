class User{
    constructor (email,password){
        this.email = email
        this.password = password
    }

    get password(){
        return `${this._password}prachi`
    }

    set password(value){
        this._password = value
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }
}

const prachi = new User("pr@chi.ai", "abc")
console.log(prachi.password)