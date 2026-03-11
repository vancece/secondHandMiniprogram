// /*
// * @Author: vancece
// * @Time: 2020/10/22 12:51
// * @ChangeTime: 2020/10/22 12:51
// * @Declaration: 正则表达式验证库
// */
const isPositiveNumber = function (number) {
    const positiveNumber = /^[+]{0,1}[1-9]\d*$|^[+]{0,1}(0\.\d*[1-9])$|^[+]{0,1}([1-9]\d*\.\d*[1-9])$/;
    return positiveNumber.test(number);
}

const isTelephone = function (telephoneString) {
    const telephoneReq = /^(((13[0-9]{1})|(14[0-9]{1})|(15[0-9]{1})|(16[0-9]{1})|(18[0-9]{1})|(19[0-9]{1})|(17[0-9]{1}))+\d{8})$/;
    return telephoneReq.test(telephoneString);
}

const atLeastHaveOneChineseLabel = function (content) {
    const req = /^[\u4e00-\u9fa5]/;
    return req.test(content);
}

//一定要在这里面注册，否则没有用
module.exports = {
    isPositiveNumber: isPositiveNumber,
    isTelephone: isTelephone,
    atLeastHaveOneChineseLabel: atLeastHaveOneChineseLabel
}
