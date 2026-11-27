let ask = (question, yes, no) => {
    confirm(question) ? yes() : no()
    return
}

ask("Do you Agree ?", () => alert("You Agreed"), () => alert("You canceled"))