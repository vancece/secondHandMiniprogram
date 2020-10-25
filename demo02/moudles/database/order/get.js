/*
* @Author: vancece
* @Time: 2020/10/23 20:31
* @ChangeTime: 2020/10/23 20:31
* @Declaration: 获得数据条目
*/
const getByOwnerOpenid = async function (OwnerOpenid, limitNumber) {
    if (OwnerOpenid === null || OwnerOpenid === '') {
        return {
            status: 'err',
            errMsg: 'OwnerOpenid为空',
            content: ''
        }
    }
    // console.log(limitNumber);

    //因为数据条目最大为20
    limitNumber = limitNumber <= 20 ? limitNumber : 20;
    const db = wx.cloud.database();
    let result = await db.collection('order').where({
        _openid: OwnerOpenid
    }).orderBy('createTime', 'desc').limit(limitNumber).get();

    result = result.data;
    //将时间戳加工成正规时间
    const getTimeStamp = require("../../../moudles/time/getTimeStamp/getTimeStamp.js")
    for (let i = 0; i < result.length; ++i) {
        result[i].expectTimeStamp = getTimeStamp.getFormatTimeByUnixTimestamp(result[i].expectTimeStamp);
        result[i].createTime = getTimeStamp.getFormatTimeByUnixTimestamp(result[i].createTime);
    }

    return {
        status: 'ok',
        errMsg: '',
        content: result
    }
}

//根据订单接收者openid获取订单
const getByReceiverOpenid = async function (receiverOpenid, limitNumber) {
    if (!receiverOpenid || receiverOpenid === '') {
        return {
            status: 'err',
            errMsg: 'receiverOpenid为空',
            content: ''
        }
    }
    // console.log(limitNumber);

    //因为数据条目最大为20
    limitNumber = limitNumber <= 20 ? limitNumber : 20;
    const db = wx.cloud.database();
    let result = await db.collection('order').where({
        goodsOwnerOpenid: receiverOpenid
    }).orderBy('createTime', 'desc').limit(limitNumber).get();

    result = result.data;
    //将时间戳加工成正规时间
    const getTimeStamp = require("../../../moudles/time/getTimeStamp/getTimeStamp.js")
    for (let i = 0; i < result.length; ++i) {
        result[i].expectTimeStamp = getTimeStamp.getFormatTimeByUnixTimestamp(result[i].expectTimeStamp);
        result[i].createTime = getTimeStamp.getFormatTimeByUnixTimestamp(result[i].createTime);
    }

    return {
        status: 'ok',
        errMsg: '',
        content: result
    }
}

//通入传入order默认id获取order的信息
const getOrderById = async function (orderId) {
    if (!orderId || orderId === '') {
        return {
            status: 'err',
            errMsg: 'orderId为空',
            content: ''
        }
    }
    const db = wx.cloud.database();
    let result = await db.collection('order').doc(orderId).get();
    result = result.data;

    //对时间进行加工
    const getTimeStamp = require("../../../moudles/time/getTimeStamp/getTimeStamp.js")
    result.expectTimeStamp = getTimeStamp.getFormatTimeByUnixTimestamp(result.expectTimeStamp);
    result.createTime = getTimeStamp.getFormatTimeByUnixTimestamp(result.createTime);
    return {
        status: 'ok',
        errMsg: '',
        content: result,
    }
}

module.exports = {
    getByOwnerOpenid: getByOwnerOpenid,
    getByReceiverOpenid: getByReceiverOpenid,
    getOrderById: getOrderById,
}

