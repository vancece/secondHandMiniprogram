/*
* @Author: vancece
* @Time: 2020/10/23 20:31
* @ChangeTime: 2020/10/23 20:31
* @Declaration: 获得数据条目
*/
const getByOwnerOpenid = async function (OwnerOpenid, limitNumber) {
    console.log("RUNRUN");
    console.log(OwnerOpenid);
    console.log(limitNumber);
    if (OwnerOpenid === null || OwnerOpenid === '') {
        return {
            status: 'err',
            errMsg: 'OwnerOpenid为空',
            content: ''
        }
    }
    console.log(limitNumber);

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

module.exports = {
    getByOwnerOpenid: getByOwnerOpenid
}

