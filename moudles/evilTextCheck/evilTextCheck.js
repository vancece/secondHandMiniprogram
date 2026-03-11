const evilTextCheck = function (content) {
    return {
        result: true,
        evilWord: ''
    }
}

//一定要在这里面注册，否则没有用
module.exports = {
    evilTextCheck: evilTextCheck
}
