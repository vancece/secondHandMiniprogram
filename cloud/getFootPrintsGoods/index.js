/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-17 14:10:25
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-19 00:40:42
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database();
const _ = db.command;
// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  // return await db.collection('goods')
  // .where({
  //   _id: _.in(event.goodsId)
  // })
  // .get()

  var total=[]
  for(var i=0;i<event.goodsId.length;i++)
  {
    let tmp = await db.collection('goods')
    .where({
      _id: event.goodsId[i]
    })
    .get()
    total.push(tmp.data[0])
  }
  return total;

  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}