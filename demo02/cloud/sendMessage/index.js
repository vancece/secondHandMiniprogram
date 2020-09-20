/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-15 13:40:21
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-19 19:59:11
 */
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {

  const db = cloud.database();
  return await db.collection('chat').add({
    data: {
        sender: event.message.sender,
        senderName:event.message.senderName,
        senderImg:event.message.senderImg, 
        receiver:event.message.receiver,
        message:event.message.message,
        time:event.message.time,
        isRead:event.message.isRead,
        senderDel:event.message.senderDel,
        receiverDel:event.message.receiverDel,
    }
})


  // const wxContext = cloud.getWXContext()
  // return {
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }
}