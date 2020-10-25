const add = async function (ownerOpenid, thingId, goodsOwnerOpenid, ownerName, ownerWechatName, ownerTelephone,
                            ownerLeaveMessage, type, address, expectDate, expectTime, thingName) {
    // console.log("*********************add**********************");
    //1.获取服务器时间戳
    const getTimeStamp = require("../../time/getTimeStamp/getTimeStamp.js")
    let nowTimeStamp = await getTimeStamp.getTimeStamp();
    // console.log(nowTimeStamp);

    // console.log("ownerOpenid");
    // console.log(ownerOpenid);
    // console.log("thingId");
    // console.log(thingId);
    // console.log("goodsOwnerOpenid");
    // console.log(goodsOwnerOpenid);
    // console.log("ownerName");
    // console.log(ownerName);
    // console.log("ownerWechatName");
    // console.log(ownerWechatName);
    // console.log("ownerTelephone");
    // console.log(ownerTelephone);
    // console.log("ownerLeaveMessage");
    // console.log(ownerLeaveMessage);
    // console.log("type");
    // console.log(type);
    // console.log("address");
    // console.log(address);
    // console.log("expectDate");
    // console.log(expectDate);
    // console.log("expectTime");
    // console.log(expectTime);

    //2.将单当前的时候转为时间戳
    let time = expectDate + ' ' + expectTime;
    //解决ios时间转化不兼容问题
    time = time.replace(/-/g,"/");
    let paramTimeStamp = new Date(time).getTime();

    //3.如果设定的交货时间戳早于现在的时间的话
    if (nowTimeStamp > paramTimeStamp) {
        return {
            status: 'err',
            errMsg: '请检查设定的时间，需要晚于当前时间',
            content: ''
        }
    }

    //4.插入数据库中
    /*
  ownerOpenid		        订单所属的用户openid
  thingId	_id	            商品或其他东西条目的默认_id
  goodsOwnerOpenid		商品所属用户openid
  ownerName		        所属用户名字
  ownerWechatName		    所属用户微信号
  ownerTelephone		    所属用户手机号
  ownerClass		        所属用户班级
  ownerLeaveMessage		所属用户对目标的留言
  status		            订单的状态0：正常
                              1：已经交易
                              2：超市
  createTime		        创建时间Unix字符串格式
  type		            种类0：二手商品 1：租借商品
  address		            所属用户期望收获地址
  expectTimeStamp         用户期望收货时间
  */

    const db = wx.cloud.database();
    //一。增加订单页面不能30分钟内提交同一订单的功能
    //1.进行数据库查询，查询用户是否有发布过针对相同商品的订单，按照时间排序，取出时间最后的那一个
    let result = await db.collection('order').where({
        _openid: ownerOpenid,
        thingId: thingId
    }).orderBy('createTime', 'desc').limit(1).get();
    console.log("RESULT");
    console.log(result);

    //如果用户对该商品下过订单的话

    //下订单的最小时间长度是
    // let limitUnixTime = 1000 * 60 * 30; //30分钟
    let limitUnixTime = 1800000; //30分钟
    if(result.data.length !== 0 && nowTimeStamp - result.data[0].createTime < limitUnixTime) {
        return {
            status: 'err',
            errMsg: '您已经有相同的订单了，在30分钟之内只能对同一商品提交一次订单哦~',
            content: ''
        }
    }

    await db.collection('order').add({
        data: {
            ownerOpenid: ownerOpenid,
            thingId: thingId,
            goodsOwnerOpenid: goodsOwnerOpenid,
            ownerName: ownerName,
            ownerWechatName: ownerWechatName,
            ownerTelephone: ownerTelephone,
            ownerLeaveMessage: ownerLeaveMessage,
            status: 0,
            createTime: nowTimeStamp,
            type: type,
            address: address,
            expectTimeStamp :paramTimeStamp,
            thingName: thingName,
        }
    });

    return {
        status: 'ok',
        errMsg: ''
    }
}

module.exports = {
    add: add
}
