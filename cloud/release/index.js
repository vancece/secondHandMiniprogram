/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-20 18:42:32
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-19 10:20:33
 */
// /*
// * @Author: vancece
// * @Time: 2020/10/21 20:01
// * @ChangeTime: 2020/10/21 20:01
// * @Declaration:
// */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const db = cloud.database();

    //获取时间
    const n = Date.now() + 8 * 3600000;
    const date = new Date(n);
    // const Y = date.getFullYear() + '年';
    // const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
    // const D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate() + '日';
    const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    const Y = date.getFullYear() + '年';
    const M = (date.getMonth() + 1) + '月';
    const D = date.getDate() + '日';
    // const h = date.getHours() + ':';
    // const m = date.getMinutes() + ':';
    // const s = date.getSeconds();
    console.log("当前时间", (Y + M + D + " " + h + m + s));
    event.goods.publishTime = Y + M + D + " " + h + m + s;
    event.goods.beOverdueTime = Date.now() + 31536000000 * 3;//3年过期

    return await db.collection('goods').add({
        data: {
            ownerWxid: wxContext.OPENID,
            title: event.goods.title,
            describe: event.goods.describe,
            sort: event.goods.sort,
            hot: event.goods.hot,
            new: event.goods.new,
            bargain: event.goods.bargain,
            purchasePrice: event.goods.purchasePrice,
            sellingPrice: event.goods.sellingPrice,
            picturesUrl: event.goods.picturesUrl,
            status: 1,
            publishTime: event.goods.publishTime,
            beOverdueTime: event.goods.beOverdueTime,
            view: 1,
            comment: [],
            timeStamp: Date.now(),
            disparity: event.goods.purchasePrice-event.goods.sellingPrice,//差价

            publicWechatName: event.goods.publicWechatName,
            publicTelephone: event.goods.publicTelephone,
            publicName: event.goods.publicName,
        }
    })

    // return {
    //   event,
    //   openid: wxContext.OPENID,
    //   appid: wxContext.APPID,
        //   unionid: wxContext.UNIONID,
    // }
}
