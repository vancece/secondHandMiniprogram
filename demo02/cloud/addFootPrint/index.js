/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-17 13:28:59
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-17 14:05:30
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database();
const _ = db.command;
// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  // return await db.collection('footPrint').add({
  //   // data 字段表示需新增的 JSON 数据
  //   data: {
  //     openid: wxContext.OPENID,

  //   }
  // })

  return await db.collection('footPrint')
  .where({
    openid:wxContext.OPENID
  })
  .update({
    data:{
    'footPrints': _.push(event.goodsId._id)
    }
    })

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}