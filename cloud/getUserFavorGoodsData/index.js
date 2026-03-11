// @Author: vancece
// @Time: 2020/9/13 10:55
// @ChangeTime: 2020/9/13 10:55
// @Declaration: 获取特定用户的收藏goods数据，不需要任何传参
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();
    try {
        //1.获取用户收藏的数据
        let userData = await db.collection('user').where({
            openid: wxContext.OPENID
        }).limit(1).get();
        userData = userData.data[0];
        console.log("获取到用户的数据为");
        console.log(userData);

        let favorData = userData.favor;//这是数组
        console.log("用户的收藏数组");
        console.log(favorData);
        let goodsData = [];
        //2.如果用户收藏的数据为空的话
        if(favorData.length === 0) {
            console.log("用户收藏的数据为空");
            return {
                goodsData: goodsData
            }
        }

        //3.进行goodsData的获取
        const _ = db.command
        goodsData = await db.collection('goods').where({
            _id: _.in(favorData)
        }).get();
        goodsData = goodsData.data;
        console.log("得到收藏的数据是");
        console.log(goodsData);
        return {
            goodsData: goodsData
        }

    } catch (err) {
        console.error(err);
    }

    return {
        event,
        openid: wxContext.OPENID,
        appid: wxContext.APPID,
        unionid: wxContext.UNIONID,
    }
}
