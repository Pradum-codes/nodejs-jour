const ask = (question, yes, no) => {
    confirm(question) ? yes() : no()
    return
}

export default ask