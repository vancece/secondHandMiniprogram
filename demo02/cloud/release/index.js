/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-20 18:42:32
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-20 22:40:12
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const db = cloud.database();


    return await db.collection('goods').add({
    data: {
        ownerWxid:wxContext.OPENID,
        title:event.goods.title,
        describe:event.goods.describe,
        sort:event.goods.sort,
        hot:event.goods.hot,
        new:event.goods.new,
        bargain:event.goods.bargain,
        purchasePrice:event.goods.purchasePrice,
        sellingPrice:event.goods.sellingPrice,
        picturesUrl:event.goods.picturesUrl,
        status:event.goods.status,
        publishTime:event.goods.publishTime,
        beOverdueTime:event.goods.beOverdueTime,
        view:event.goods.view
    }
   })

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}