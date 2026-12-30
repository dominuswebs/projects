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

    variable scope

        if branch

        function scope

        file scope - outside any function

    Using _ as a variable 

        _ can be used as a variable name, Go interprets it as a value that we do not want to use just yet

        the function os.ReadFile returns 2 values - []byte and error. if we only care about the data - []byte we can
        use _ to receive the error value

        This is useful because Go compiler will throw an error if we do not use a variable - "declared but not used"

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

    func [funtion name](param1 [type1], param [type2]) (return type, return type, ...) {}

    functions in go can return multiple values, we need to assign each value to a new variable

        func myFunc(n int) (int, int, int) {
            return n * 3, n * 6, n * 9
        }

        n3, n6, n9 := myFunc(3)

    we can name the return types and just use the return keyword on its own and go will know what to return

        func anotherFunc(n int) (a int, b int) {
            a = n * 2
            b = n * 3
            return
        }

        go knows to return a and b

# control structures

    for - the only loop in go

        for i := 0; i < 2; i++ {

        }

        infinite loop 

        for {...}

            use "break" to get out of a loop

            use "continue" to start a new iteration, skipping over any code after continue

        we can also use a condition that yields a boolean to control the loop

        for someCondition {
            ...
        }

    switch

        Go automatically exits the switch after executing a matching case, no need for break

        - break explicitly exits the switch (or the innermost for, switch, or select).
        - fallthrough tells Go to execute the next case, regardless of whether its condition matches.

        example

        switch value {
        case 1:
            fmt.Println("One")
            fallthrough
        case 2:
            fmt.Println("Two")
        case 3:
            fmt.Println("Three")
        }

        possible usage for fallthrough

        switch level {
        case "error":
            fmt.Println("Logging error")
            fallthrough
        case "warning":
            fmt.Println("Sending notification")
            fallthrough
        case "info":
            fmt.Println("Writing to log")
        }

        If level is "error", all three operations execute.

        If level is "warning", the last two execute.

        If level is "info", only the last executes.

        Go's fallthrough is quite restrictive:
        - It only works at the end of a case.
        - It only executes the immediately following case.
        - It doesn't evaluate the next case's condition.


# Error handling

    Usually errors do not crash the application. For example readFile throws an error is the file does not exist but
    will not stop the execution. In this case the readFile function will return an empty []byte collection.

  ## panic()

       "panic" is a built-in function that immediately stops normal execution when a program encounters an unrecoverable error or a critical runtime bug. Unlike languages that rely heavily on try/catch exceptions (such as JavaScript or PHP), Go uses explicit error return values for expected failures and reserves panic for situations where the program cannot safely continue.

        Panic sequence:

            1. Halts execution. The current function stops running immediately.

            2. Unwinds the stack. Go walks back up the current goroutine's call stack.

            3. Runs defer statements. Any deferred functions scheduled in the unwinding stack execute in Last-In, First-Out (LIFO) order—allowing you to clean up resources like open files or mutexes.

            4. Crashes the program. If the panic reaches the top of the goroutine without being caught, the program prints the panic value and a stack trace to stderr, then exits with status code 2.

        You can handle (or intercept) a panic using recover() inside a defer statement, though Go treats it as a last-resort recovery rather than normal flow control.

# keywords

  ## nil

    Special value -> absence of a useful value. Equal to "null" in other languages

    nil is only the zero value for six specific reference/pointer types: pointers, slices, maps, channels, functions, and interfaces. Primitive types cannot be nil (for example, an uninitialized int defaults to 0, a string to "", and a bool to false).