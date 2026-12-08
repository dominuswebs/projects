packages are how we split the application, every application needs at least one
multiples files can be part of the same package

similar to js modules where we can import and export package features

# main

    main package and main function are important because go seems them as our application entry point

    main module - (NOT PACKAGE) - a module is a collection of packages - it is basically our application

        command: go mod init {path/app-name}

            generates go.mod file

        command: go build

            generates an OS specific executable of our application

        dev commmand: go run {file}

            Runs that particular file - useful for dev

        dev command: go run . 

            Only if you have a a go.mod file - will run that module file

    main function - go will run this function when the application starts

        Only one can exist

        The only time we dont need one is when we are creating a library that is supposed to included in a project. 



# variables

    Go infers type 

    We can set the type during variable definition

        var [var name] [var type] = [value]

            var myVal float64 = 10

    Go provides helper functions to transform variable types 

        var myInt = 1000 can be cast to float with float64(myInt)

    we can omit the [var] keyword where the type should be inferred by go. We use := intead of =

        myVar := "ABC" 

    We can declare multiple variables on the same line as long as they share the same type ( if we set it)

        var a, b float64 = 1000, 10

    if we dont set the type, so go infers it, we can also declare multiple variables

        var a, b = 1000, "abc" or a,b := 1000, "abc"

    variables can be initialised with no value

        var myVar float64

# constants

    const [const name] [type - optional] = [value]

# strings

    Printing to console

        format strings with fmt.Printf. %v is just the variable value, no formatting. %0.2f formats a float with 2 decimal point values - 1020.23

            fmt.Printf("My String %v and my float %0.2f", vValue, fFloat)

        If we want to use "%" character we need to use %%

    To store as variable

        fmt.Sprintf - so we can use the formatting as above

    Multiline strings

        to allow for multiline strings we need to use ``. It keeps all line breaks in the string and treats all \n as an actual string. 

# functions

    