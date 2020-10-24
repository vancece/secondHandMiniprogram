/*
* @Author: vancece
* @Time: 2020/10/23 14:13
* @ChangeTime: 2020/10/23 14:13
* @Declaration: 获取当前时间戳
*/

const getTimeStamp = async function () {
    let result = await wx.cloud.callFunction({name: 'getTime', data: {}});
    return result.result.timeStamp;
}

const getFormatTime = async function () {
    let date = new Date(await getTimeStamp());
    const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    const Y = date.getFullYear() + '年';
    const M = (date.getMonth() + 1) + '月';
    const D = date.getDate() + '日';
    return String(Y + M + D + " " + h + m + s);
}

const getFormatTimeOnlyDate = async function () {
    let date = new Date(await getTimeStamp());
    const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    const Y = date.getFullYear() + '年';
    const M = (date.getMonth() + 1) + '月';
    const D = date.getDate() + '日';
    return String(Y + M + D);
}

const getFormatTimeByUnixTimestamp = function (unixTimestamp) {
    let date = new Date(unixTimestamp);
    const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    const Y = date.getFullYear() + '年';
    const M = (date.getMonth() + 1) + '月';
    const D = date.getDate() + '日';
    return String(Y + M + D + " " + h + m + s);
}

module.exports = {
    getTimeStamp: getTimeStamp,
    getFormatTime: getFormatTime,
    getFormatTimeOnlyDate:getFormatTimeOnlyDate,
    getFormatTimeByUnixTimestamp: getFormatTimeByUnixTimestamp
}
