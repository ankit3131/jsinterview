    const employe1 = {
        name:"Ankit",
        salary:45000
    }
    const employe2 = {
        name:"Rahul",
        salary:60000
    }

    function alldetails(total) {

        let salary = this.salary + total

        console.log(`names , ${salary}`)
    }

    const Ankitnames = alldetails.bind(employe1 , 1000)
    const Rahulnames = alldetails.bind(employe2 , 1500)

    Ankitnames()
    Rahulnames()