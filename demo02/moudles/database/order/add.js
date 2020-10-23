const add = async function (ownerOpenid, thingId, goodsOwnerOpenid, ownerName, ownerWechatName, ownerTelephone,
                            ownerClass, ownerLeaveMessage, type, address) {
    console.log("*********************add**********************");
    //1.调用云函数获取当前时间戳

    /*
    ownerOpenid		        订单所属的用户openid
    outOfDateTime	        一串数字	Unix字符格式，过期时间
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
    */
    //1.获取时间戳
    let result = await wx.cloud.callFunction({name: 'getTime', data: {}});
    let nowTImeStamp = result.result.timeStamp;
    console.log(nowTImeStamp);

    //2.将单当前的时候转为时间戳
    console.log()
    // let paramTimeStamp =
}


module.exports = {
    add: add
}
